/* Prices stay regular in products.json. The discount is valid only in this window. */
(function (root, factory) {
  const campaign = factory();
  if (typeof module === 'object' && module.exports) module.exports = campaign;
  else root.DjiCampaign = campaign;
})(typeof window !== 'undefined' ? window : this, function () {
  const start = Date.parse('2026-11-25T00:00:00+08:00');
  const end = Date.parse('2026-11-28T00:00:00+08:00');
  const day = 86400000;
  // Pocket 4P Standard includes both black (4) and Pearl White (5).
  const eligibleIds = new Set([2, 4, 5, 9, 7]);
  const discount = 50000;
  const giftValue = 150000;
  function isActive(now = Date.now()) { return now >= start && now < end; }
  function offerFor(product, now = Date.now()) {
    if (!isActive(now) || !eligibleIds.has(product.id)) return null;
    return { regular: product.price, price: product.price - discount, discount, giftValue };
  }
  function priceFor(product, now = Date.now()) { return offerFor(product, now)?.price ?? product.price; }
  function deadlineLabel(now = Date.now()) {
    if (!isActive(now)) return '';
    if (now >= end - day) return 'ӨНӨӨДӨР ДУУСНА!';
    if (now >= end - 2 * day) return 'МАРГААШ ДУУСНА!';
    return '11.27-НЫГ ДУУСТАЛ';
  }
  // Refresh the deadline wording at Ulaanbaatar midnight, including in an open tab.
  function nextBoundary(now = Date.now()) {
    return [start, end - 2 * day, end - day, end].find(boundary => boundary > now) ?? null;
  }
  return Object.freeze({ start, end, isActive, offerFor, priceFor, deadlineLabel, nextBoundary });
});
