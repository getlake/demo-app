// Prices in cents.
export function total(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
export function formatUSD(cents) {
  return '$' + (cents / 100).toFixed(2);
}
