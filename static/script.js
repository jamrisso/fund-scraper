// UI Elements - Settings & Rates
const usdInvestmentInput = document.getElementById('usdInvestment');
const twdInvestmentInput = document.getElementById('twdInvestment');
const rateBuyInput = document.getElementById('rateBuy');
const rateSellInput = document.getElementById('rateSell');
const headerExchangeRate = document.getElementById('headerExchangeRate');
const btnRefresh = document.getElementById('btnRefresh');
const updateTimeEl = document.getElementById('updateTime');
const appVersionEl = document.getElementById('appVersion');

// 前端靜態檔版本（與 main.py 的 APP_VERSION 各自獨立，用來確認部署）
const FRONTEND_VERSION = '1.1.0';

// UI Elements - Currency toggle (radio buttons)
const currencyTWDRadio = document.getElementById('currencyTWD');
const currencyUSDRadio = document.getElementById('currencyUSD');
const currencyModeHint = document.getElementById('currencyModeHint');

// UI Elements - Monthly Target
const monthlyTargetInput = document.getElementById('monthlyTarget');
const targetPrefix = document.getElementById('targetPrefix');

// UI Elements - Achievement
const totalMonthlyPayoutEl = document.getElementById('totalMonthlyPayout');
const achievementRateEl = document.getElementById('achievementRate');
const achievementBarFillEl = document.getElementById('achievementBarFill');

// UI Elements - Weather
const temperatureEl = document.getElementById('temperature');
const locationEl = document.getElementById('location');
const weatherIconEl = document.getElementById('weatherIcon');

// 基金 DOM 卡片對照表
const fundCards = {
  'B20,073': {
    navInput: document.querySelector('.fund-card[data-fund-id="B20,073"] .fund-nav'),
    navDateEl: document.getElementById('allianzAmNavDate'),
    investInput: document.querySelector('.fund-card[data-fund-id="B20,073"] .fund-investment'),
    unitsDisplayEl: document.getElementById('allianzAmUnits'),
    distInput: document.querySelector('.fund-card[data-fund-id="B20,073"] .fund-distribution'),
    twdPayoutEl: document.getElementById('allianzAmTwdPayout'),
    usdPayoutEl: document.getElementById('allianzAmUsdPayout'),
    yieldEl: document.getElementById('allianzAmYield'),
    reqTwdEl: document.getElementById('allianzAmReqTwd'),
    reqUsdEl: document.getElementById('allianzAmReqUsd'),
    reqUnitsEl: document.getElementById('allianzAmReqUnits'),
  },
  'B090460': {
    navInput: document.querySelector('.fund-card[data-fund-id="B090460"] .fund-nav'),
    navDateEl: document.getElementById('blackrockNavDate'),
    investInput: document.querySelector('.fund-card[data-fund-id="B090460"] .fund-investment'),
    unitsDisplayEl: document.getElementById('blackrockUnits'),
    distInput: document.querySelector('.fund-card[data-fund-id="B090460"] .fund-distribution'),
    twdPayoutEl: document.getElementById('blackrockTwdPayout'),
    usdPayoutEl: document.getElementById('blackrockUsdPayout'),
    yieldEl: document.getElementById('blackrockYield'),
    reqTwdEl: document.getElementById('blackrockReqTwd'),
    reqUsdEl: document.getElementById('blackrockReqUsd'),
    reqUnitsEl: document.getElementById('blackrockReqUnits'),
  },
  'A36138': {
    navInput: document.querySelector('.fund-card[data-fund-id="A36138"] .fund-nav'),
    navDateEl: document.getElementById('allianzAiNavDate'),
    investInput: document.querySelector('.fund-card[data-fund-id="A36138"] .fund-investment'),
    unitsDisplayEl: document.getElementById('allianzAiUnits'),
    distInput: document.querySelector('.fund-card[data-fund-id="A36138"] .fund-distribution'),
    twdPayoutEl: document.getElementById('allianzAiTwdPayout'),
    usdPayoutEl: document.getElementById('allianzAiUsdPayout'),
    yieldEl: document.getElementById('allianzAiYield'),
    reqTwdEl: document.getElementById('allianzAiReqTwd'),
    reqUsdEl: document.getElementById('allianzAiReqUsd'),
    reqUnitsEl: document.getElementById('allianzAiReqUnits'),
  },
};

// Weather Settings
const TAIPEI_LAT = 25.0330;
const TAIPEI_LON = 121.5654;
const WEATHER_API = `https://api.open-meteo.com/v1/forecast?latitude=${TAIPEI_LAT}&longitude=${TAIPEI_LON}&current_weather=true&temperature_unit=celsius`;

function getWeatherIconSVG(code) {
  if (typeof code !== 'number') return '';
  if (code === 0 || code === 1) {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle class="svg-sun" cx="50" cy="50" r="22" fill="#ffa726" stroke="#ffe082" stroke-width="4" />
      </svg>`;
  } else if (code === 2 || code === 3 || code === 45 || code === 48) {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path class="svg-cloud" d="M26 62 a16 16 0 0 1 8 -30 a20 20 0 0 1 30 2 a14 14 0 0 1 5 28 z" fill="#eceff1" stroke="#cfd8dc" stroke-width="2" />
      </svg>`;
  } else if ((code >= 51 && code <= 55) || (code >= 61 && code <= 65) || (code >= 80 && code <= 82)) {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path class="svg-cloud" d="M26 62 a16 16 0 0 1 8 -30 a20 20 0 0 1 30 2 a14 14 0 0 1 5 28 z" fill="#b0bec5" stroke="#90a4ae" stroke-width="2" />
        <line class="svg-rain-drop" x1="45" y1="64" x2="42" y2="72" stroke="#29b6f6" stroke-width="3" stroke-linecap="round" />
        <line class="svg-rain-drop" x1="55" y1="64" x2="52" y2="72" stroke="#29b6f6" stroke-width="3" stroke-linecap="round" />
      </svg>`;
  } else if (code === 95 || code === 96 || code === 99) {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path class="svg-cloud" d="M26 62 a16 16 0 0 1 8 -30 a20 20 0 0 1 30 2 a14 14 0 0 1 5 28 z" fill="#78909c" stroke="#546e7a" stroke-width="2" />
        <path class="svg-lightning" d="M46 62 L38 72 L46 72 L42 82 L52 70 L46 70 Z" fill="#ffd54f" stroke="#ffca28" stroke-width="0.8" />
      </svg>`;
  }
  return `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path class="svg-cloud" d="M26 62 a16 16 0 0 1 8 -30 a20 20 0 0 1 30 2 a14 14 0 0 1 5 28 z" fill="#eceff1" stroke="#cfd8dc" stroke-width="2" />
    </svg>`;
}

async function fetchWeather() {
  try {
    const response = await fetch(WEATHER_API);
    if (!response.ok) throw new Error('天氣抓取失敗');
    const data = await response.json();
    const temp = data?.current_weather?.temperature;
    const weathercode = data?.current_weather?.weathercode;
    if (typeof temp === 'number') {
      temperatureEl.textContent = `${temp.toFixed(1)}°C`;
    }
    if (typeof weathercode === 'number') {
      weatherIconEl.innerHTML = getWeatherIconSVG(weathercode);
    }
  } catch (error) {
    console.error('Weather error:', error);
    temperatureEl.textContent = '--°C';
  }
}

async function getReverseGeocode(lat, lon) {
  try {
    const endpoint = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`;
    const response = await fetch(endpoint, { headers: { 'Accept-Language': 'zh-TW' } });
    if (response.ok) {
      const data = await response.json();
      const address = data.address || {};
      const loc = address.city || address.town || address.village || address.county || address.state;
      if (loc) { locationEl.textContent = loc; return; }
    }
    locationEl.textContent = '台北市';
  } catch (e) {
    locationEl.textContent = '台北市';
  }
}

function acquireLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => getReverseGeocode(pos.coords.latitude, pos.coords.longitude),
      () => { locationEl.textContent = '台北市'; },
      { timeout: 8000 }
    );
  } else {
    locationEl.textContent = '台北市';
  }
}

// ── 幣別切換核心 ─────────────────────────────────────────────────────────────

function isUSDMode() {
  return currencyUSDRadio.checked;
}

function updateInvestLabels() {
  const label = isUSDMode() ? '投資金額 (USD)' : '投資金額 (TWD)';
  document.querySelectorAll('.invest-label').forEach(el => { el.textContent = label; });
}

// 切換幣別時自動換算各輸入框數值，_prevIsUSD 記錄上一次狀態
let _prevIsUSD = true; // 與 HTML 初始 checked 狀態一致 (USD)

function handleCurrencyModeChange() {
  const isNowUSD = isUSDMode();
  if (isNowUSD === _prevIsUSD) return;

  const sellRate = parseFloat(rateSellInput.value) || 0;
  if (sellRate > 0) {
    Object.keys(fundCards).forEach(fundId => {
      const card = fundCards[fundId];
      const val = parseFloat(card.investInput.value) || 0;
      if (_prevIsUSD) {
        // USD → TWD：乘以賣出匯率
        card.investInput.value = Math.round(val * sellRate).toString();
      } else {
        // TWD → USD：除以賣出匯率
        card.investInput.value = (val / sellRate).toFixed(2);
      }
    });

    // 同步換算月配息目標
    const targetVal = parseFloat(monthlyTargetInput.value) || 0;
    if (_prevIsUSD) {
      monthlyTargetInput.value = Math.round(targetVal * sellRate).toString();
    } else {
      monthlyTargetInput.value = (targetVal / sellRate).toFixed(2);
    }
  }

  _prevIsUSD = isNowUSD;
  recalculateAll();
}

// ── 主動態計算核心 ────────────────────────────────────────────────────────────

function recalculateAll() {
  const buyRate = parseFloat(rateBuyInput.value) || 0;
  const sellRate = parseFloat(rateSellInput.value) || 0;
  const isUSD = isUSDMode();

  headerExchangeRate.textContent = `買: ${buyRate.toFixed(4)} / 賣: ${sellRate.toFixed(4)}`;

  const currSymbol = isUSD ? '$' : 'NT$';
  targetPrefix.textContent = currSymbol;
  if (currencyModeHint) currencyModeHint.textContent = `目前幣別：${isUSD ? 'USD' : 'TWD'}`;
  updateInvestLabels();

  let totalUsdPayout = 0;
  let totalTwdPayout = 0;
  let totalUsdInvest = 0;
  let totalTwdInvest = 0;

  Object.keys(fundCards).forEach(fundId => {
    const card = fundCards[fundId];
    const nav = parseFloat(card.navInput.value) || 0;
    const rawInvest = parseFloat(card.investInput.value) || 0;
    const dist = parseFloat(card.distInput.value);
    const distVal = (typeof dist === 'number' && !isNaN(dist)) ? dist : 0;

    // 統一轉換為 USD 進行計算
    const usdInvest = isUSD ? rawInvest : (sellRate > 0 ? rawInvest / sellRate : 0);
    const twdInvest = isUSD ? rawInvest * sellRate : rawInvest;

    totalUsdInvest += usdInvest;
    totalTwdInvest += twdInvest;

    // 單位數 = usdInvest / NAV
    const units = (nav > 0) ? usdInvest / nav : 0;
    if (card.unitsDisplayEl) {
      card.unitsDisplayEl.textContent = units.toLocaleString(undefined, {
        minimumFractionDigits: 4, maximumFractionDigits: 4
      });
    }

    const usdPayout = units * distVal;
    const twdPayout = usdPayout * buyRate;

    // 年化配息率為基金內在收益率，與幣別無關
    const annualYield = (nav > 0 && distVal >= 0) ? ((distVal / nav) * 12) * 100 : 0;

    totalUsdPayout += usdPayout;
    totalTwdPayout += twdPayout;

    card.twdPayoutEl.textContent = `NT$ ${twdPayout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;
    card.usdPayoutEl.textContent = `$ ${usdPayout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })} USD`;

    // 主幣別高亮
    card.twdPayoutEl.className = 'result-val' + (isUSD ? '' : ' highlight-green');
    card.usdPayoutEl.className = 'result-val' + (isUSD ? ' highlight-green' : '');

    card.yieldEl.textContent = `${annualYield.toFixed(2)}%`;
  });

  // 投資總額摘要（永遠同時顯示 USD 與 TWD）
  usdInvestmentInput.value = totalUsdInvest.toFixed(2);
  twdInvestmentInput.value = Math.round(totalTwdInvest).toString();

  // 達成狀況：以目前選定幣別比對目標
  const target = parseFloat(monthlyTargetInput.value) || 0;
  const totalPayout = isUSD ? totalUsdPayout : totalTwdPayout;
  const currSuffix = isUSD ? ' USD' : '';

  totalMonthlyPayoutEl.textContent = `${currSymbol} ${totalPayout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${currSuffix}`;

  if (target > 0) {
    const pct = (totalPayout / target) * 100;
    achievementRateEl.textContent = `${pct.toFixed(1)}%`;
    achievementRateEl.className = 'achievement-rate ' + (pct >= 100 ? 'achieved' : 'not-achieved');
    if (achievementBarFillEl) {
      achievementBarFillEl.style.width = `${Math.min(pct, 100).toFixed(1)}%`;
      achievementBarFillEl.className = 'achievement-bar-fill ' + (pct >= 100 ? 'bar-achieved' : '');
    }
  } else {
    achievementRateEl.textContent = '--';
    if (achievementBarFillEl) achievementBarFillEl.style.width = '0%';
  }

  // 需準備資金估算：TWD目標先換USD，USD目標直接用
  const targetUsd = isUSD ? target : (sellRate > 0 ? target / sellRate : 0);

  Object.keys(fundCards).forEach(fundId => {
    const card = fundCards[fundId];
    const nav = parseFloat(card.navInput.value) || 0;
    const distRaw = parseFloat(card.distInput.value);
    const dist = (typeof distRaw === 'number' && !isNaN(distRaw)) ? distRaw : null;

    if (dist !== null && dist > 0 && nav > 0) {
      const reqUnits = targetUsd / dist;
      const reqUsd = reqUnits * nav;
      const reqTwd = reqUsd * sellRate;

      card.reqTwdEl.textContent = `NT$ ${reqTwd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      card.reqUsdEl.textContent = `$ ${reqUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
      card.reqUnitsEl.textContent = reqUnits.toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 4 });

      // 主幣別高亮
      card.reqTwdEl.className = 'metric-val' + (isUSD ? '' : ' text-glow');
      card.reqUsdEl.className = 'metric-val' + (isUSD ? ' text-glow' : '');
    } else {
      const msg = nav <= 0 ? '待更新淨值' : '計算錯誤';
      card.reqTwdEl.textContent = msg;
      card.reqUsdEl.textContent = msg;
      card.reqUnitsEl.textContent = '0.0000';
      card.reqTwdEl.className = 'metric-val';
      card.reqUsdEl.className = 'metric-val';
    }
  });
}

// ── API 資料串接 ───────────────────────────────────────────────────────────────

async function syncLiveData() {
  btnRefresh.disabled = true;
  btnRefresh.textContent = '正在同步資料...';

  try {
    const response = await fetch('/api/data');
    if (!response.ok) throw new Error('API 回應異常');
    const data = await response.json();

    // 0. 顯示後端版本（確認 Cloud Run 部署的 main.py 版本）
    if (appVersionEl) {
      const backend = data.version || '未知';
      appVersionEl.textContent = `前端 v${FRONTEND_VERSION} · 後端 v${backend}`;
    }

    // 1. 更新匯率（賣出為申購換美金用，買入為配息換台幣用）
    if (data.rates) {
      if (data.rates.usd_spot_buy != null) {
        rateBuyInput.value = data.rates.usd_spot_buy.toFixed(4);
      }
      if (data.rates.usd_spot_sell != null) {
        rateSellInput.value = data.rates.usd_spot_sell.toFixed(4);
      }
      if (data.rates.error) {
        console.warn('匯率抓取失敗，保留現有值:', data.rates.error);
      }
    }

    // 2. 更新基金最新淨值與配息金額（後端已優先使用 Anue 抓取值）
    if (data.funds && Array.isArray(data.funds)) {
      data.funds.forEach(fund => {
        const card = fundCards[fund.id];
        if (!card) return;

        if (fund.nav !== null && fund.nav !== undefined) {
          card.navInput.value = fund.nav.toFixed(4);
        } else {
          card.navInput.value = '';
        }

        if (typeof fund.distribution === 'number') {
          card.distInput.value = fund.distribution.toFixed(4);
        }

        if (card.navDateEl) {
          card.navDateEl.textContent = fund.nav_date || '--';
        }
      });
    }

    // 3. 更新同步時間
    updateTimeEl.textContent = new Date().toLocaleString();

    recalculateAll();
  } catch (error) {
    console.error('Sync error:', error);
    alert('無法從後端 API 同步即時資料，將使用本機預設值。請確認 main.py 已正常運行。');
    updateTimeEl.textContent = new Date().toLocaleString() + ' (使用預設值)';
    recalculateAll();
  } finally {
    btnRefresh.disabled = false;
    btnRefresh.textContent = '同步最新數據';
  }
}

// ── 事件監聽 ──────────────────────────────────────────────────────────────────

[rateBuyInput, rateSellInput, monthlyTargetInput].forEach(el => {
  el.addEventListener('input', recalculateAll);
});

Object.keys(fundCards).forEach(fundId => {
  const card = fundCards[fundId];
  [card.navInput, card.investInput, card.distInput].forEach(input => {
    input.addEventListener('input', recalculateAll);
  });
});

// 幣別切換（radio 按鈕）
[currencyTWDRadio, currencyUSDRadio].forEach(radio => {
  radio.addEventListener('change', handleCurrencyModeChange);
});

btnRefresh.addEventListener('click', syncLiveData);

// ── 頁面初始化 ────────────────────────────────────────────────────────────────

function init() {
  _prevIsUSD = isUSDMode(); // 與 HTML 初始 checked 狀態同步
  if (appVersionEl) appVersionEl.textContent = `前端 v${FRONTEND_VERSION} · 後端 --`;
  fetchWeather();
  acquireLocation();
  syncLiveData();
  setInterval(fetchWeather, 15 * 60 * 1000);
}

window.addEventListener('load', init);
