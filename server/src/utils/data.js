const { v4: uuidv4 } = require("uuid");
 coins = [
  { id: uuidv4(), symbol: "BTC", name: "Bitcoin", amount: 0.5, notes: "Long term" },
  { id: uuidv4(), symbol: "ETH", name: "Ethereum", amount: 2, notes: "Staking soon" }
];

 SYMBOL_TO_CG = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  LTC: 'litecoin',
  XRP: 'ripple',
  BCH: 'bitcoin-cash',
  DOGE: 'dogecoin',
  ADA: 'cardano',
  DOT: 'polkadot',
  SOL: 'solana',
  TRX: 'tron',
  MATIC: 'matic-network'
};
module.exports={coins,SYMBOL_TO_CG}


