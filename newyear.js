/* DJI Creator Hub — Шинэ жилийн шилэн загвар, 3 диногийн урамшуулал, бэлэг сонгогч · 2026-12-01
   app.js-ийн products, productImage, money, currentPrice, openProduct, isSoldOut, esc-ийг ашиглана.
   index.html-д app.js-ийн ДАРАА defer-тэйгээр холбоно; newyear.css-тэй хамт ажиллана. */
(() => {
  const NEW_YEAR = Date.parse('2027-01-01T00:00:00+08:00');
  const SEASON_END = NEW_YEAR; // 2027.01.01-нээс шинэ жилийн нэмэлтүүд автоматаар унтарна (holiday.js-тэй адил).

  /* ---------- 1. Жижиг засварууд ---------- */
  // Лого дээр дарахад хуудасны эхэнд очно (өмнө нь href="#").
  document.querySelectorAll('a.brand[href="#"]').forEach(a => a.setAttribute('href', '#top'));
  // Хугацаа нь дууссан Halloween баннерыг бүр мөсөн хасна (CSS-ээр нуугдсан байсан).
  document.querySelector('.halloween-catalog-banner')?.remove();
  // Ойлгомжгүй "Үнэ ₮-өөр" бичгийг тодруулна.
  document.querySelectorAll('.results-line span').forEach(s => {
    if (s.textContent.trim() === 'Үнэ ₮-өөр') s.textContent = 'Үнийг төгрөгөөр (₮) харуулав';
  });

  // Google хайлтад дэлгүүрийн хаяг, цаг, утас зөв гарахад туслах бүтэцтэй өгөгдөл.
  if (!document.querySelector('script[data-store-ld]')) {
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.dataset.storeLd = '';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'ElectronicsStore',
      name: 'DJI Creator Hub', url: 'https://djicreatorhub.mn/',
      image: 'https://djicreatorhub.mn/assets/og-image.jpg',
      telephone: ['+976 6993-0666', '+976 6999-0107'],
      address: { '@type': 'PostalAddress', streetAddress: 'Central Mall, 4 давхар, Зүүн 4 зам', addressLocality: 'Улаанбаатар', addressCountry: 'MN' },
      openingHours: 'Mo-Su 11:00-21:00',
      sameAs: ['https://www.facebook.com/djicreatorhub']
    });
    document.head.appendChild(ld);
  }

  if (Date.now() >= SEASON_END) return;

  document.body.classList.add('ny');
  const daysLeft = () => Math.max(0, Math.ceil((NEW_YEAR - Date.now()) / 86400000));

  /* ---------- 2а. Нүүрний баннер (Facebook cover-той ижил) ---------- */
  const shell = document.querySelector('.holiday-shell');
  if (shell && !shell.querySelector('.ny-banner')) {
    document.body.classList.add('ny-has-banner');
    shell.insertAdjacentHTML('afterbegin', `
      <a class="ny-banner" href="#gift-finder" aria-label="Шинэ жилийн бэлгүүдээ сонгох">
        <picture>
          <source media="(max-width: 700px)" srcset="assets/holiday-20261201/banner-xmas-mobile.webp" width="1200" height="900">
          <img src="assets/holiday-20261201/banner-xmas.webp" width="2400" height="888" alt="DJI Creator Hub — гацуур мод, бэлгүүд, VR нүдний шилтэй дино. Everything You Need, Right Here" fetchpriority="high">
        </picture>
      </a>`);
    // Текстийг 2 баганад хуваана: зүүн — гарчиг, баруун — урамшуулал, товч, статистик
    const copy = shell.querySelector('.holiday-copy');
    if (copy && !copy.querySelector('.ny-copy-left')) {
      const left = document.createElement('div'), right = document.createElement('div');
      left.className = 'ny-copy-left'; right.className = 'ny-copy-right';
      ['.holiday-kicker', '#holiday-title', '.holiday-lead'].forEach(s => { const el = copy.querySelector(s); if (el) left.appendChild(el); });
      ['.holiday-offer', '.holiday-actions', '.holiday-official'].forEach(s => { const el = copy.querySelector(s); if (el) right.appendChild(el); });
      copy.prepend(left, right);
    }
  }

  /* ---------- 2. Нүүр: 3 дино + шилэн статистик ---------- */
  const art = document.querySelector('.holiday-art');
  if (art && !art.querySelector('.ny-dinos')) {
    const dinos = document.createElement('div');
    dinos.className = 'ny-dinos';
    dinos.innerHTML = `
      <div class="ny-year" aria-hidden="true">2027</div>
      <div class="ny-glow" aria-hidden="true"></div>
      <div class="ny-horizon" aria-hidden="true"></div>
      <span class="ny-ornament" style="left:14%;--s:24px;--l:70px" aria-hidden="true"></span>
      <span class="ny-ornament" style="left:36%;--s:18px;--l:40px;--c:rgba(244,241,234,.7);animation-delay:-1.5s" aria-hidden="true"></span>
      <span class="ny-ornament" style="left:66%;--s:30px;--l:55px;animation-delay:-3s" aria-hidden="true"></span>
      <span class="ny-ornament" style="left:86%;--s:20px;--l:85px;--c:rgba(120,185,255,.75);animation-delay:-2s" aria-hidden="true"></span>
      <a class="ny-card mom" href="#catalog" data-cat-go="mic" aria-label="Ээждээ: микрофон үзэх"><img src="assets/dino-mom.webp" alt="Микрофонтой ээж дино"><span>ЭЭЖДЭЭ 🎁</span></a>
      <a class="ny-card dad" href="#catalog" data-cat-go="camera" aria-label="Аавдаа: камер үзэх"><img src="assets/dino-dad.webp" alt="Камертай аав дино"><span>ААВДАА 🎁</span></a>
      <a class="ny-card baby" href="#catalog" data-cat-go="drone" aria-label="Бяцхандаа: дрон үзэх"><img src="assets/dino-baby.webp" alt="Дрон нисгэж буй бяцхан дино"><span>БЯЦХАНДАА 🎁</span></a>`;
    art.prepend(dinos);
    const note = art.querySelector('.holiday-art-note');
    if (note) note.innerHTML = '<span aria-hidden="true">✧</span> Шинэ оныг гэр бүлээрээ бүтээе.';
  }
  document.addEventListener('click', e => {
    const go = e.target.closest('[data-cat-go]');
    if (go && typeof chooseCategory === 'function') chooseCategory(go.dataset.catGo);
  });

  // Унах цас, гялалзах одод, баярын бичиг
  const hero = document.querySelector('.holiday-hero');
  if (hero && !hero.querySelector('.ny-snowfall')) {
    hero.insertAdjacentHTML('afterbegin', '<div class="ny-snowfall" aria-hidden="true"><i></i><i></i><i></i></div>' +
      [[8,18,9],[22,8,7],[47,14,11],[58,6,8],[92,12,10],[96,40,7],[40,78,8],[12,70,6]]
        .map(([x, y, s], i) => `<span class="ny-star" style="left:${x}%;top:${y}%;--s:${s}px;animation-delay:-${i * 0.7}s" aria-hidden="true"></span>`).join(''));
    const line = hero.querySelector('.holiday-bottomline span:last-child');
    if (line) line.textContent = 'MERRY CHRISTMAS · HAPPY NEW YEAR 2027';
  }

  const actions = document.querySelector('.holiday-actions');
  if (actions && !document.querySelector('.ny-stats')) {
    const stats = document.createElement('div');
    stats.className = 'ny-stats';
    stats.innerHTML = `
      <div class="ny-stat"><i aria-hidden="true">🎁</i><div><b>Бэлэг бүрд</b>12-р сарын турш</div></div>
      <div class="ny-stat"><i aria-hidden="true">✧</i><div><b data-ny-days>${daysLeft()} хоног</b>Шинэ он хүртэл</div></div>
      <div class="ny-stat"><i aria-hidden="true">₮</i><div><b>0₮ урьдчилгаа</b>Хуваан төлөх</div></div>`;
    actions.after(stats);
    setInterval(() => { const b = stats.querySelector('[data-ny-days]'); if (b) b.textContent = daysLeft() > 0 ? daysLeft() + ' хоног' : 'Шинэ он!'; }, 60000);
  }

  /* ---------- 3. Creator Family → шинэ жилийн урамшуулал ---------- */
  const fam = document.querySelector('.creator-family');
  if (fam && !fam.dataset.ny) {
    fam.dataset.ny = '1';
    const eb = fam.querySelector('.family-heading .eyebrow');
    if (eb) eb.textContent = 'ШИНЭ ЖИЛИЙН УРАМШУУЛАЛ · CREATOR FAMILY';
    const h = fam.querySelector('#family-title');
    if (h) h.innerHTML = 'Шинэ оныг<br>гэр бүлээрээ бүтээе.';
    const p = fam.querySelector('.family-heading p');
    if (p) p.innerHTML = 'Аавдаа камер, ээждээ микрофон, бяцхандаа дрон.<br>Худалдан авалт бүр шинэ жилийн бэлэгтэй.<br><strong>12-р сарын турш.</strong>';
    const copy = {
      camera: ['ААВДАА / CAPTURE', 'Мөч бүрийг үлдээх бэлэг.'],
      mic:    ['ЭЭЖДЭЭ / SOUND', 'Түүхээ ярих бэлэг.'],
      drone:  ['БЯЦХАНДАА / EXPLORE', 'Шинэ өнцөг нээх бэлэг.']
    };
    fam.querySelectorAll('.family-grid a').forEach(a => {
      const cat = (a.getAttribute('onclick') || '').match(/chooseCategory\('(\w+)'\)/)?.[1];
      if (!cat || !copy[cat]) return;
      a.dataset.nyCat = cat;
      const artEl = a.querySelector('.family-art');
      if (artEl && !artEl.querySelector('.ny-gift-badge')) artEl.insertAdjacentHTML('beforeend', '<span class="ny-gift-badge">🎁 Бэлэгтэй</span>');
      const label = a.querySelector('div:last-child > span'), title = a.querySelector('h3'), more = a.querySelector('b');
      if (label) label.textContent = copy[cat][0];
      if (title) title.textContent = copy[cat][1];
      if (more && !a.querySelector('.ny-from')) more.insertAdjacentHTML('beforebegin', '<span class="ny-from"></span>');
    });
  }
  // Ангилал бүрийн хамгийн бага үнийг products.json-оос авч харуулна.
  function fillFromPrices() {
    document.querySelectorAll('.family-grid a[data-ny-cat]').forEach(a => {
      const list = products.filter(p => p.category === a.dataset.nyCat && !isSoldOut(p));
      const el = a.querySelector('.ny-from');
      if (el && list.length) el.innerHTML = '<strong>' + money(Math.min(...list.map(currentPrice))) + '</strong>-өөс эхэлнэ';
    });
  }

  /* ---------- 4. Бэлэг сонгогч ---------- */
  const WHO = [
    { id: 'vlog',   label: 'Влог, контент хийдэг',  why: 'Влог, контентод тохиромжтой', match: p => /Pocket|Mic|Mobile/i.test(p.name) },
    { id: 'travel', label: 'Аялах дуртай',          why: 'Аялалд авч явахад хялбар',    match: p => /Action|360|Pocket|Nano|Mini 5|Neo|Air 3S|Avata/i.test(p.name) },
    { id: 'family', label: 'Гэр бүлийн дурсамж',    why: 'Гэр бүлийн мөчийг хадгална',  match: p => /Pocket|Nano|Mobile|Neo/i.test(p.name) },
    { id: 'sky',    label: 'Агаараас зураг авах',   why: 'Агаараас гайхалтай зураг',     match: p => p.category === 'drone' },
    { id: 'sport',  label: 'Спорт, адал явдал',     why: 'Хөдөлгөөнтэй бичлэгт бат бөх', match: p => /Action|360|Avata|Neo/i.test(p.name) },
    { id: 'small',  label: 'Жижиг бэлэг',           why: 'Нэмэлт бэлэгт тохиромжтой',    match: p => p.category === 'accessory' || p.category === 'mic' }
  ];
  const BUDGET = [
    { id: 'b1', label: '500,000₮ хүртэл',     min: 0,       max: 500000 },
    { id: 'b2', label: '500k – 1.5 сая₮',     min: 500000,  max: 1500000 },
    { id: 'b3', label: '1.5 – 3 сая₮',        min: 1500000, max: 3000000 },
    { id: 'b4', label: '3 сая₮-с дээш',       min: 3000000, max: Infinity },
    { id: 'any', label: 'Төсөв хамаагүй',     min: 0,       max: Infinity }
  ];
  let who = 'vlog', budget = 'any';

  const catalog = document.getElementById('catalog');
  if (!catalog || document.getElementById('gift-finder')) return;
  const section = document.createElement('section');
  section.id = 'gift-finder';
  section.className = 'gift-finder';
  section.setAttribute('aria-labelledby', 'gf-title');
  const chips = (list, group, current) => list.map(o =>
    `<button type="button" class="gf-chip" data-${group}="${o.id}" aria-pressed="${o.id === current}">${o.label}</button>`).join('');
  section.innerHTML = `
    <div class="gf-head"><div><div class="eyebrow">БЭЛЭГ СОНГОГЧ · 2 АЛХАМ</div>
      <h2 id="gf-title">Хэнд бэлэглэх вэ?<br><em>Бид санал болгоё.</em></h2></div>
      <p>Бэлэглэх хүнийхээ сонирхол, төсвөө сонгоход тохирох загварууд шууд гарч ирнэ.</p></div>
    <div class="gf-step"><span class="gf-step-label" id="gf-who-label">1 · Сонирхол</span>
      <div class="gf-chips" role="group" aria-labelledby="gf-who-label">${chips(WHO, 'who', who)}</div></div>
    <div class="gf-step"><span class="gf-step-label" id="gf-budget-label">2 · Төсөв</span>
      <div class="gf-chips" role="group" aria-labelledby="gf-budget-label">${chips(BUDGET, 'budget', budget)}</div></div>
    <div id="gf-results" class="gf-results" aria-live="polite"></div>
    <p class="gf-more">Шийдэж ядаж байна уу? <a href="https://m.me/djicreatorhub?ref=gift_finder" target="_blank" rel="noopener">Бидэнд бичээрэй</a>, тохирох бэлгийг хамт сонгоё. Худалдан авалт бүр шинэ жилийн бэлэгтэй 🎁</p>`;
  catalog.before(section);

  // Нүүрний "Бэлгээ сонгох" товчийг бэлэг сонгогч руу чиглүүлнэ.
  document.querySelectorAll('.holiday-actions a[href="#catalog"]').forEach(a => a.setAttribute('href', '#gift-finder'));

  const ready = () => typeof products !== 'undefined' && Array.isArray(products) && products.length > 0;

  function draw() {
    const box = document.getElementById('gf-results');
    if (!ready()) { box.innerHTML = '<p class="gf-empty">Бүтээгдэхүүнийг ачаалж байна…</p>'; return; }
    const w = WHO.find(x => x.id === who), b = BUDGET.find(x => x.id === budget);
    const seen = new Set();
    const list = products
      .filter(p => !isSoldOut(p) && w.match(p) && (w.id === 'small' || p.category !== 'accessory'))
      .filter(p => { const pr = currentPrice(p); return pr >= b.min && pr < b.max; })
      .sort((a, c) => currentPrice(a) - currentPrice(c))
      .filter(p => { const key = p.family + '|' + p.name; if (seen.has(key)) return false; seen.add(key); return true; }) // загвар бүрээс хамгийн хямд багцыг үлдээнэ
      .slice(0, 8);
    if (!list.length) {
      box.innerHTML = `<p class="gf-empty">Энэ төсөвт тохирох загвар одоогоор алга. Өөр төсөв сонгох эсвэл <a href="https://m.me/djicreatorhub?ref=gift_finder" target="_blank" rel="noopener">бидэнтэй чатлаарай</a>.</p>`;
      return;
    }
    box.innerHTML = list.map(p => {
      const img = productImage(p);
      return `<button type="button" class="gf-card" data-id="${p.id}" aria-label="${esc(p.name + ' ' + p.combo)} — ${money(currentPrice(p))}, дэлгэрэнгүй">
        <div class="gf-img">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}</div>
        <strong>${esc(p.name)}</strong><span>${esc(p.combo)}</span><b>${money(currentPrice(p))}</b>
        <span class="gf-why">✓ ${esc(w.why)}</span></button>`;
    }).join('');
  }

  section.addEventListener('click', e => {
    const chip = e.target.closest('.gf-chip');
    if (chip) {
      if (chip.dataset.who) who = chip.dataset.who;
      if (chip.dataset.budget) budget = chip.dataset.budget;
      section.querySelectorAll('.gf-chip').forEach(c =>
        c.setAttribute('aria-pressed', String(c.dataset.who === who || c.dataset.budget === budget)));
      draw(); return;
    }
    const card = e.target.closest('.gf-card');
    if (card) openProduct(Number(card.dataset.id));
  });

  draw();
  if (ready()) fillFromPrices();
  else {
    const wait = setInterval(() => { if (ready()) { clearInterval(wait); draw(); fillFromPrices(); } }, 300);
    setTimeout(() => clearInterval(wait), 20000);
  }
})();
