export function quote({ hours, rate, discountPct = 0, taxPct = 0 }) {
  const n = (v) => Math.max(0, Number(v) || 0);
  const subtotal = n(hours) * n(rate);
  const discount = subtotal * Math.min(n(discountPct), 100) / 100;
  const tax = (subtotal - discount) * n(taxPct) / 100;
  return { subtotal, discount, tax, total: subtotal - discount + tax };
}
