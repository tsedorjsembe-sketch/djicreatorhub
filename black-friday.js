(() => {
  // Midnight in Ulaanbaatar: inclusive November 13–15, exclusive November 16.
  const start = Date.parse('2026-11-13T00:00:00+08:00');
  const end = Date.parse('2026-11-16T00:00:00+08:00');
  const campaign = document.getElementById('black-friday-hero');
  const winter = document.querySelector('.winter-offer');
  let active;
  function updateCampaign() {
    const now = Date.now();
    const enabled = now >= start && now < end;
    if (enabled === active) return;
    active = enabled;
    campaign.hidden = !enabled;
    winter.hidden = enabled;
    document.documentElement.classList.toggle('black-friday-active', enabled);
    if (enabled) {
      const poster = campaign.querySelector('img');
      poster.loading = 'eager';
      poster.fetchPriority = 'high';
    }
  }
  updateCampaign();
  setInterval(updateCampaign, 1000);
  document.addEventListener('visibilitychange', updateCampaign);
  window.addEventListener('pageshow', updateCampaign);
})();
