(() => {
  const end = Date.parse('2026-11-01T00:00:00+08:00');
  const start = Date.parse('2026-10-26T00:00:00+08:00');
  const hero = document.querySelector('.hero');
  const original = hero.innerHTML;
  let active = false;
  function updateSeason() {
    const now = Date.now();
    const enabled = now >= start && now < end;
    if (enabled === active) return;
    active = enabled;
    document.documentElement.classList.toggle('halloween', enabled);
    if (!enabled) {hero.innerHTML = original; return;}
    hero.innerHTML = `<div class="hero-copy"><div class="eyebrow"><i class="red-dot"></i> DJI CREATOR HUB / HALLOWEEN</div><div class="season-pill">HALLOWEEN SPECIAL <span>10.31 ХҮРТЭЛ</span></div><h1>Нууцлаг хайрцагт<br><em>юу байгаа бол?</em></h1><p>Дуртай төхөөрөмжөө сонгоод,<br>Halloween-ий Mystery Box-оо нээгээрэй.</p><div class="season-actions"><a class="button" href="#catalog">Бүтээгдэхүүн үзэх <span>↗</span></a><a class="season-chat" href="https://m.me/djicreatorhub" target="_blank" rel="noopener">Бэлгийн талаар асуух ↗</a></div><div class="hero-foot">MYSTERY BOX <span>2026.10.31-НИЙГ ДУУСТАЛ</span></div></div><div class="hero-visual mystery-visual"><img src="assets/halloween-mystery-box.png" alt="DJI Creator Hub Halloween Mystery Box — хулуу, бэлэг, чихэртэй постер" fetchpriority="high"></div>`;
  }
  updateSeason();
  setInterval(updateSeason, 60000);
  document.addEventListener('visibilitychange', updateSeason);
})();
