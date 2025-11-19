const axios= require('axios');
const { SYMBOL_TO_CG } = require('./data');
async function fetchPrices(symbols) {
  // convert to CoinGecko ids, skip unknowns
  const ids = symbols.map(s => SYMBOL_TO_CG[s.toUpperCase()]).filter(Boolean);
  if (ids.length === 0) {
    // fallback: return simulated small prices
    const out = {};
    symbols.forEach(s => out[s.toUpperCase()] = +(100 * (1 + (Math.random()-0.5)*0.1)).toFixed(2));
    return out;
  }
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(ids.join(','))}&vs_currencies=usd`;
  try {
    const resp = await axios.get(url, { timeout: 7000 });
    const data = resp.data; // e.g. { bitcoin: { usd: 60000 }, ethereum: { usd: 3500 } }
    const result = {};
    symbols.forEach(s => {
      const id = SYMBOL_TO_CG[s.toUpperCase()];
      if (id && data[id] && data[id].usd !== undefined) result[s.toUpperCase()] = +data[id].usd;
      else result[s.toUpperCase()] = +(100 * (1 + (Math.random()-0.5)*0.1)).toFixed(2); // fallback simulated
    });
    return result;
  } catch (e) {
    console.error('CoinGecko fetch failed', e.message || e);
    const out = {};
    symbols.forEach(s => out[s.toUpperCase()] = +(100 * (1 + (Math.random()-0.5)*0.1)).toFixed(2));
    return out;
  }
}
module.exports=fetchPrices