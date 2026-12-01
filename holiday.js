// Keep the dated December offer from being presented as current after the season.
(() => {
  const end = Date.parse('2027-01-01T00:00:00+08:00');
  if (Date.now() < end) return;
  const offer = document.querySelector('.holiday-offer');
  if (offer) offer.hidden = true;
  const gifts = document.querySelector('#holiday-gifts');
  if (gifts) gifts.hidden = true;
  document.querySelectorAll('a[href="#holiday-gifts"]').forEach(link => { link.hidden = true; });
})();
