const { getCoins, getcoinbyid, createCoins, updateCoinByid, deleteCoinByid } = require("../coins.controller.js/coin.controller");

const coinroter = require("express").Router();


coinroter.get('/api/coins',getCoins)
coinroter.get('/api/coins/:id',getcoinbyid)
coinroter.post('/api/coins',createCoins)
coinroter.put('/api/coins/:id',updateCoinByid)
coinroter.delete('/api/coins/:id',deleteCoinByid)


module.exports=coinroter