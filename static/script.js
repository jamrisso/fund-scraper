// UI Elements - Settings & Rates
const usdInvestmentInput = document.getElementById('usdInvestment');
const twdInvestmentInput = document.getElementById('twdInvestment');
const rateBuyInput = document.getElementById('rateBuy');
const rateSellInput = document.getElementById('rateSell');
const headerExchangeRate = document.getElementById('headerExchangeRate');
const btnRefresh = document.getElementById('btnRefresh');
const updateTimeEl = document.getElementById('updateTime');

// UI Elements - Monthly Target
const monthlyTargetInput = document.getElementById('monthlyTarget');
const currencyToggle = document.getElementById('currencyToggle');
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

// 主動態計算核心
function recalculateAll() {
  const buyRate = parseFloat(rateBuyInput.value) || 0;
  const sellRate = parseFloat(rateSellInput.value) || 0;
  const isTargetUsd = currencyToggle.checked;

  headerExchangeRate.textContent = `買: ${buyRate.toFixed(4)} / 賣: ${sellRate.toFixed(4)}`;

  let totalUsdPayout = 0;
  let totalTwdPayout = 0;
  let totalUsdInvest = 0;

  Object.keys(fundCards).forEach(fundId => {
    const card = fundCards[fundId];
    const nav = parseFloat(card.navInput.value) || 0;
    const invest = parseFloat(card.investInput.value) || 0;
    const dist = parseFloat(card.distInput.value);  // Finding 2: don't use || 0 yet, check null below
    const distVal = (typeof dist === 'number' && !isNaN(dist)) ? dist : 0;

    totalUsdInvest += invest;

    // Auto-calculate units = investment / nav (Finding 3 refactor)
    const units = (nav > 0) ? invest / nav : 0;
    if (card.unitsDisplayEl) {
      card.unitsDisplayEl.textContent = units.toLocaleString(undefined, {
        minimumFractionDigits: 4, maximumFractionDigits: 4
      });
    }

    // Payout: USD distributions converted to TWD use buyRate (bank buys your USD dividends)
    const usdPayout = units * distVal;
    const twdPayout = units * distVal * buyRate;

    // Finding 3: per-fund annual yield = (dist / nav) * 12 * 100%  (no cross-fund denominator)
    const annualYield = (nav > 0 && distVal >= 0) ? ((distVal / nav) * 12) * 100 : 0;

    totalUsdPayout += usdPayout;
    totalTwdPayout += twdPayout;

    card.twdPayoutEl.textContent = `NT$ ${twdPayout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;
    card.usdPayoutEl.textContent = `$ ${usdPayout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })} USD`;
    card.yieldEl.textContent = `${annualYield.toFixed(2)}%`;
  });

  // Update portfolio summary (read-only auto-sum fields, Finding 5 resolved by design)
  usdInvestmentInput.value = totalUsdInvest.toFixed(2);
  twdInvestmentInput.value = (totalUsdInvest * sellRate).toFixed(0);

  // Achievement: total payout vs target in current display currency
  const target = parseFloat(monthlyTargetInput.value) || 0;
  const totalPayout = isTargetUsd ? totalUsdPayout : totalTwdPayout;
  const currSymbol = isTargetUsd ? '$' : 'NT$';
  const currSuffix = isTargetUsd ? ' USD' : '';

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

  // Target estimation in right panel
  // Finding 4: TWD target → USD uses sellRate (buying USD from bank costs sellRate TWD each)
  const targetUsd = isTargetUsd ? target : (sellRate > 0 ? target / sellRate : 0);

  Object.keys(fundCards).forEach(fundId => {
    const card = fundCards[fundId];
    const nav = parseFloat(card.navInput.value) || 0;
    const distRaw = parseFloat(card.distInput.value);
    // Finding 2: typeof check so dist=0 is treated as valid, not skipped
    const dist = (typeof distRaw === 'number' && !isNaN(distRaw)) ? distRaw : null;

    if (dist !== null && dist > 0 && nav > 0) {
      const reqUnits = targetUsd / dist;
      const reqUsd = reqUnits * nav;
      const reqTwd = reqUsd * sellRate;

      card.reqTwdEl.textContent = `NT$ ${reqTwd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      card.reqUsdEl.textContent = `$ ${reqUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
      card.reqUnitsEl.textContent = reqUnits.toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 4 });
    } else {
      const msg = nav <= 0 ? '待更新淨值' : '計算錯誤';
      card.reqTwdEl.textContent = msg;
      card.reqUsdEl.textContent = msg;
      card.reqUnitsEl.textContent = '0.0000';
    }
  });
}

// API 資料串接
async function syncLiveData() {
  btnRefresh.disabled = true;
  btnRefresh.textContent = '正在同步資料...';

  try {
    const response = await fetch('/api/data');
    if (!response.ok) throw new Error('API 回應異常');
    const data = await response.json();

    // 1. 更新匯率 (Finding 6: rates can now be null on scrape failure)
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

    // 2. 更新基金最新淨值 (Finding 1: nav can be null; Finding 2: dist=0 is valid)
    if (data.funds && Array.isArray(data.funds)) {
      data.funds.forEach(fund => {
        const card = fundCards[fund.id];
        if (!card) return;

        // Finding 1: null nav → leave field empty so user sees data is missing
        if (fund.nav !== null && fund.nav !== undefined) {
          card.navInput.value = fund.nav.toFixed(4);
        } else {
          card.navInput.value = '';
        }

        // Finding 2: typeof check, not falsy check — dist=0 must still be written
        if (typeof fund.default_distribution === 'number') {
          card.distInput.value = fund.default_distribution.toFixed(4);
        }

        // NAV date display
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
    // Bonus: corrected filename in alert message
    alert('無法從後端 API 同步即時資料，將使用本機預設值。請確認 main.py 已正常運行。');
    updateTimeEl.textContent = new Date().toLocaleString() + ' (使用預設值)';
    recalculateAll();
  } finally {
    btnRefresh.disabled = false;
    btnRefresh.textContent = '同步最新數據';
  }
}

// 事件監聽：匯率與目標
[rateBuyInput, rateSellInput, monthlyTargetInput].forEach(el => {
  el.addEventListener('input', recalculateAll);
});

// 事件監聽：各基金卡片輸入 (investInput triggers unit recalc via recalculateAll)
Object.keys(fundCards).forEach(fundId => {
  const card = fundCards[fundId];
  [card.navInput, card.investInput, card.distInput].forEach(input => {
    input.addEventListener('input', recalculateAll);
  });
});

// 幣別切換：更新前綴文字並重新計算
currencyToggle.addEventListener('change', () => {
  targetPrefix.textContent = currencyToggle.checked ? '$' : 'NT$';
  recalculateAll();
});

btnRefresh.addEventListener('click', syncLiveData);

// 頁面初始化
function init() {
  fetchWeather();
  acquireLocation();
  syncLiveData();
  setInterval(fetchWeather, 15 * 60 * 1000);
}

window.addEventListener('load', init);
