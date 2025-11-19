const { coins } = require("../utils/data");
const fetchPrices = require("../utils/function");
const { v4: uuidv4 } = require("uuid");
const getCoins=async (req, res)=>{
    const symbols = Array.from(new Set(coins.map(c => c.symbol.toUpperCase())));
    const prices = await fetchPrices(symbols);
  const result = coins.map(c => ({ ...c, price: prices[c.symbol.toUpperCase()] || 0 }));
  res.json(result);
}

const getcoinbyid=async (req, res)=>{
     const coin = coins.find(c => c.id === req.params.id);
  if (!coin) return res.status(404).json({ error: 'Not found' });
  const prices = await fetchPrices([coin.symbol]);
  res.json({ ...coin, price: prices[coin.symbol.toUpperCase()] || 0 });
}


const createCoins=(req, res)=>{
    const { symbol, name, amount, notes } = req.body;
  if (!symbol || !name) return res.status(400).json({ error: 'symbol and name required' });
  const newCoin = { id: uuidv4(), symbol, name, amount: amount || 0, notes: notes || '' };
  coins.push(newCoin);
  res.status(201).json(newCoin);
}

const updateCoinByid=(req, res)=>{
    const idx = coins.findIndex(c => c.id === req.params.id);
      if (idx === -1) return res.status(404).json({ error: 'Not found' });
      const { symbol, name, amount, notes } = req.body;
      coins[idx] = { ...coins[idx], symbol: symbol || coins[idx].symbol, name: name || coins[idx].name, amount: amount ?? coins[idx].amount, notes: notes ?? coins[idx].notes };
      res.json(coins[idx]);
}

const deleteCoinByid=(req, res)=>{
    const idx = coins.findIndex(c => c.id === req.params.id);
      if (idx === -1) return res.status(404).json({ error: 'Not found' });
      const removed = coins.splice(idx, 1)[0];
      res.json(removed);
}

module.exports={getCoins,getcoinbyid,createCoins,updateCoinByid,deleteCoinByid}