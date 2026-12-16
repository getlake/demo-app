import http from 'node:http';
import { total, formatUSD } from './prices.js';
const cart = [{ name: 'Coffee', price: 450, qty: 2 }, { name: 'Bagel', price: 300, qty: 1 }];
http.createServer((req, res) => {
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ items: cart, total: formatUSD(total(cart)) }));
}).listen(process.env.PORT || 3000);
