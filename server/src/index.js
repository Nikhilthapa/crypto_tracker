const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuidv4 } = require("uuid");
// TLS/proxy helpers
const fs = require('fs');
const https = require('https');
// const axiosBase = require('axios');
const axios= require('axios')
const { coins, SYMBOL_TO_CG} = require('./utils/data');
const fetchPrices = require('./utils/function');
const coinroter = require('./routers/coin.router');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
/*
app.get('/api/coins', async (req, res) => {
  // fetch real prices for all unique symbols in list
  const symbols = Array.from(new Set(coins.map(c => c.symbol.toUpperCase())));
  const prices = await fetchPrices(symbols);
  const result = coins.map(c => ({ ...c, price: prices[c.symbol.toUpperCase()] || 0 }));
  res.json(result);
});

app.get('/api/coins/:id', async (req, res) => {
  const coin = coins.find(c => c.id === req.params.id);
  if (!coin) return res.status(404).json({ error: 'Not found' });
  const prices = await fetchPrices([coin.symbol]);
  res.json({ ...coin, price: prices[coin.symbol.toUpperCase()] || 0 });
});
/*
app.post('/api/coins', (req, res) => {
  const { symbol, name, amount, notes } = req.body;
  if (!symbol || !name) return res.status(400).json({ error: 'symbol and name required' });
  const newCoin = { id: uuidv4(), symbol, name, amount: amount || 0, notes: notes || '' };
  coins.push(newCoin);
  res.status(201).json(newCoin);
});
*/
/*
app.put('/api/coins/:id', (req, res) => {
  const idx = coins.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const { symbol, name, amount, notes } = req.body;
  coins[idx] = { ...coins[idx], symbol: symbol || coins[idx].symbol, name: name || coins[idx].name, amount: amount ?? coins[idx].amount, notes: notes ?? coins[idx].notes };
  res.json(coins[idx]);
});

app.delete('/api/coins/:id', (req, res) => {
  const idx = coins.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const removed = coins.splice(idx, 1)[0];
  res.json(removed);
});
*/

app.use('',coinroter)
// health
app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
