import os
import re
import logging
from urllib.parse import quote
from flask import Flask, jsonify, send_from_directory, abort
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup

logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')

# Bump this when deploying so the frontend can confirm which build is live.
APP_VERSION = "1.1.0"

app = Flask(__name__)

_allowed_origins = os.environ.get("ALLOWED_ORIGINS", "*").split(",")
CORS(app, origins=_allowed_origins)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    )
}

FUND_LIST = [
    {
        "id": "B20,073",
        "name": "安聯收益成長基金-AM穩定月收類股(美元)",
        "url": (
            "https://fund.cnyes.com/detail/%E5%AE%89%E8%81%AF%E6%94%B6%E7%9B%8A%E6%88%90%E9%95%B7"
            "%E5%9F%BA%E9%87%91-AM%E7%A9%A9%E5%AE%9A%E6%9C%88%E6%94%B6%E9%A1%9E%E8%82%A1/B20%2C073"
        ),
        "default_distribution": 0.0550,
    },
    {
        "id": "A36138",
        "name": "安聯AI收益成長多重資產基金-B類型(月配息)-美元",
        "url": (
            "https://fund.cnyes.com/detail/%E5%AE%89%E8%81%AFAI%E6%94%B6%E7%9B%8A%E6%88%90%E9%95%B7"
            "%E5%A4%9A%E9%87%8D%E8%B3%87%E7%94%A2%E5%9F%BA%E9%87%91-B%E9%A1%9E%E5%9E%8B"
            "(%E6%9C%88%E9%85%8D%E6%81%AF)-%E7%BE%8E%E5%85%83/A36138"
        ),
        "default_distribution": 0.0880,
    },
    {
        "id": "B090460",
        "name": "貝萊德世界科技基金 A10美元(總報酬穩定配息)",
        "url": (
            "https://fund.cnyes.com/detail/%E8%B2%9D%E8%90%8A%E5%BE%B7%E4%B8%96%E7%95%8C%E7%A7%91"
            "%E6%8A%80%E5%9F%BA%E9%87%91%20A10%E7%BE%8E%E5%85%83"
            "(%E7%B8%BD%E5%A0%B1%E9%85%AC%E7%A9%A9%E5%AE%9A%E9%85%8D%E6%81%AF)/B090460"
        ),
        "default_distribution": 0.1470,
    },
]

# Serving only these extensions prevents source-code exposure (Finding 8)
ALLOWED_EXTENSIONS = {'.html', '.js', '.css', '.jpg', '.jpeg', '.png', '.ico', '.svg', '.woff', '.woff2'}

_DATE_PATTERNS = [
    re.compile(r'"date"\s*:\s*"?(\d{4}[-/]\d{2}[-/]\d{2})"?'),
    re.compile(r'"priceDate"\s*:\s*"?(\d{4}[-/]\d{2}[-/]\d{2})"?'),
    re.compile(r'"navDate"\s*:\s*"?(\d{4}[-/]\d{2}[-/]\d{2})"?'),
    re.compile(r'"updateDate"\s*:\s*"?(\d{4}[-/]\d{2}[-/]\d{2})"?'),
]

# The detail page loads 歷史配息 (dividend history) client-side, so the amounts are
# NOT in the page HTML — they come from this separate JSON API.
_DIVIDEND_API = "https://fund.api.cnyes.com/fund/api/v1/funds/{fund_id}/dividend"


def _extract_nav_and_date(html: str, fund_id: str):
    """Search for nav and date within 800 chars of the fund ID to avoid cross-fund contamination."""
    idx = html.find('"' + fund_id + '"')
    if idx < 0:
        return None, None
    segment = html[idx: idx + 800]
    nav_match = re.search(r'"nav"\s*:\s*([0-9]+(?:\.[0-9]+)?)', segment)
    nav = float(nav_match.group(1)) if nav_match else None
    nav_date = None
    for pat in _DATE_PATTERNS:
        m = pat.search(segment)
        if m:
            nav_date = m.group(1)
            break
    return nav, nav_date


def _fetch_latest_distribution(fund_id: str):
    """Fetch the most recent USD distribution per unit from Anue's dividend API.
    Returns None on failure; caller falls back to the hardcoded default.
    Sanity range 0.001–10 filters out bad values."""
    try:
        url = _DIVIDEND_API.format(fund_id=quote(fund_id, safe=""))
        resp = requests.get(url, headers=HEADERS, timeout=20)
        resp.raise_for_status()
        rows = resp.json().get("items", {}).get("data", [])
        if not rows:
            return None
        # Pick the row with the most recent ex-dividend date (don't rely on API order).
        latest = max(rows, key=lambda r: r.get("excludingDate") or 0)
        val = float(latest["totalDistribution"])
        if 0.001 <= val <= 10:
            return val
        return None
    except Exception as e:
        logging.warning("基金 %s 配息 API 抓取失敗: %s", fund_id, e)
        return None


def fetch_fund_data():
    """Fetch NAV, nav_date, and latest distribution for each fund."""
    result = []
    for fund in FUND_LIST:
        try:
            resp = requests.get(fund["url"], headers=HEADERS, timeout=20)
            resp.raise_for_status()
            nav, nav_date = _extract_nav_and_date(resp.text, fund["id"])
            scraped_dist = _fetch_latest_distribution(fund["id"])
            distribution = scraped_dist if scraped_dist is not None else fund["default_distribution"]
            if scraped_dist is None:
                logging.warning("基金 %s 配息金額抓取失敗，使用預設值 %.4f", fund["id"], distribution)
            result.append({
                "name": fund["name"],
                "id": fund["id"],
                "nav": nav,
                "nav_date": nav_date,
                "distribution": distribution,
                "error": nav is None,
            })
        except Exception as e:
            logging.error("抓取基金 %s 失敗: %s", fund["id"], e)
            result.append({
                "name": fund["name"],
                "id": fund["id"],
                "nav": None,
                "nav_date": None,
                "distribution": fund["default_distribution"],
                "error": True,
            })
    return result


def fetch_usd_rates():
    """Fetch USD spot rates from Bank of Taiwan. Returns error dict on failure (Finding 6)."""
    try:
        resp = requests.get("https://rate.bot.com.tw/xrt?Lang=zh-TW", headers=HEADERS, timeout=20)
        resp.raise_for_status()  # Finding 6: detect non-200 responses
        soup = BeautifulSoup(resp.text, "html.parser")
        usd_img = soup.find("img", {"alt": "美金"})
        if not usd_img:
            raise ValueError("找不到美金匯率元素，網頁結構可能已變更")
        row = usd_img.find_parent("tr")
        if not row:
            raise ValueError("找不到匯率所在的 tr 元素")
        cells = {td.get("data-table"): td.get_text(strip=True) for td in row.find_all("td")}
        return {
            "usd_spot_buy": float(cells["本行即期買入"].replace(",", "")),
            "usd_spot_sell": float(cells["本行即期賣出"].replace(",", "")),
        }
    except Exception as e:
        logging.error("匯率抓取失敗: %s", e)
        # Finding 6: return null instead of silently returning stale hardcoded values
        return {"usd_spot_buy": None, "usd_spot_sell": None, "error": str(e)}


@app.route('/api/data')
def get_data():
    try:
        data = fetch_fund_data()
        rates = fetch_usd_rates()
        return jsonify({"version": APP_VERSION, "rates": rates, "funds": data})
    except Exception as e:
        logging.error("API error: %s", e)  # Finding 10: log details internally
        return jsonify({"error": "資料同步失敗，請稍後再試"}), 500  # Finding 10: generic message to client


@app.route('/')
def index():
    return send_from_directory('static', 'index.html')


@app.route('/<path:path>')
def send_static(path):
    # Finding 8: whitelist extensions + serve only from static/ subdirectory
    if os.path.splitext(path)[1].lower() not in ALLOWED_EXTENSIONS:
        abort(404)
    return send_from_directory('static', path)


if __name__ == '__main__':
    port = int(os.environ.get("PORT", 8080))
    app.run(host='0.0.0.0', port=port)
