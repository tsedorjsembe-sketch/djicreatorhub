let products=[],families={},category='camera';
let detailProductId=null;
const labels={camera:'КАМЕР',drone:'ДРОН',mic:'МИКРОФОН',gimbal:'ТОГТВОРЖУУЛАГЧ',accessory:'ДАГАЛДАХ ХЭРЭГСЭЛ'};const money=n=>n.toLocaleString('en-US')+'₮';const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function productImage(p){if(p.image)return p.image;if([12,15,16,18].includes(p.id))return 'assets/variant-'+p.id+'.png';if(p.id===5&&!families[p.family]?.whiteImage)return '';return p.id===5?families[p.family].whiteImage:families[p.family]?.image||''}
function isColorDup(p){if(isSoldOut(p)||p.availability==='in_stock'||document.querySelector('#search').value.trim())return false;const i=(p.combo||'').indexOf(' · ');if(i<0)return false;const base=p.combo.slice(0,i);return products.some(x=>x!==p&&x.family===p.family&&x.combo===base)}
function render(){let list=products.filter(p=>(p.category===category)&&!isColorDup(p)&&(p.name+' '+p.combo).toLowerCase().includes(document.querySelector('#search').value.trim().toLowerCase()));let sort=document.querySelector('#sort').value;if(sort!=='default')list.sort((a,b)=>sort==='asc'?currentPrice(a)-currentPrice(b):currentPrice(b)-currentPrice(a));document.querySelector('#count').textContent=list.length+' бүтээгдэхүүн, багц';document.querySelector('#empty').hidden=!!list.length;document.querySelector('#products').innerHTML=list.map(productCard).join('')}
function isSoldOut(p){return p.availability==='out_of_stock'}
function stockBadge(p){return isSoldOut(p)?'<span class="stock-badge"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.7"/><path d="M6.5 10h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>Дууссан</span>':''}
function preorderButton(p,className='button dark preorder-button'){return `<a class="${className}" href="https://m.me/djicreatorhub?ref=product_${p.id}" target="_blank" rel="noopener" aria-label="${esc(p.name+' '+p.combo)} — Урьдчилсан захиалга өгөх, чатаар холбогдох"><span>Урьдчилсан захиалга өгөх</span><span>Чатаар холбогдох</span></a>`}
function productCard(p){
  const content=`<div class="product-image">${stockBadge(p)}${productImage(p)?`<img src="${productImage(p)}" alt="${esc(p.name)}" loading="lazy">`:`<span class="missing">${esc(p.name)}<br>${p.id===5?'Pearl White':'Зураг удахгүй'}</span>`}<span class="season-card-decor" aria-hidden="true"><span class="season-card-label">HALLOWEEN</span><span class="season-pumpkin"></span><span class="season-bat"></span></span><span class="arrow" aria-hidden="true">+</span></div><div class="product-category">${labels[p.category]}</div><h3>${esc(p.name)}</h3><div class="combo">${esc(p.combo)}</div>${priceMarkup(p)}${campaignGift(p)}`;
  if(isSoldOut(p))return `<article class="product sold-out-product" data-product-id="${p.id}"><button type="button" class="sold-out-details" onclick="openProduct(${p.id})" aria-label="${esc(p.name+' '+p.combo)} дэлгэрэнгүй">${content}</button>${preorderButton(p,'button dark preorder-button catalog-preorder')}${paymentNote()}</article>`;
  return `<button class="product" onclick="openProduct(${p.id})" aria-label="${esc(p.name+' '+p.combo)} дэлгэрэнгүй">${content}${paymentNote()}</button>`;
}

function chooseCategory(c){category=c;document.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('active',b.dataset.cat===c));render()}
function boxContents(p){const b=p.box;if(!b)return '';return `<section class="box-contents" id="detail-box" aria-labelledby="box-heading"><div class="detail-section-heading"><span class="eyebrow">IN THE BOX</span><h3 id="box-heading">Багцад юу дагалдах вэ?</h3><p>${esc(p.name)} · ${esc(p.combo)}</p></div>${p.category==='mic'?'<p class="fine">TX — дамжуулагч · RX — хүлээн авагч</p>':''}<ul class="box-grid">${b.items.map(i=>`<li class="${i.image?'':'box-text-only'}">${i.image?`<div class="box-item-image"><img src="${esc(i.image)}" alt="${esc(i.name)}" loading="lazy" onerror="this.parentElement.hidden=true"></div>`:''}<h4>${esc(i.name)}</h4><p class="box-quantity">× ${i.quantity}${i.unit==='хос'?' хос':''}</p>${i.remark?`<p class="fine">${esc(i.remark)}</p>`:''}</li>`).join('')}</ul>${b.note?`<p class="box-note">${esc(b.note)}</p>`:''}<div class="box-source"><span>DJI-ийн албан ёсны багцын бүрдэл · ${esc(b.checkedAt)}</span><a href="${esc(b.source)}" target="_blank" rel="noopener">Эх сурвалжийг харах</a></div><p class="fine">Зураггүй зүйлсийг нэр, тоо ширхгээр нь харуулав. Багцын бүрдэл нь дэлгүүрийн нэмэлт бэлгээс тусдаа. Бүсийн хувилбар, өнгө болон бодит хайрцгийн бүрдлийг захиалахдаа баталгаажуулаарай.</p></section>`}
function productStory(p){const d=p.detail;if(!d)return '';return `<section id="detail-story" class="product-story"><div class="detail-section-heading"><span class="eyebrow">ИЛҮҮ ОЙРООС</span><h3>Өөрийнхөөрөө бүтээ.</h3><p>${esc(d.intro)}</p></div>${d.features.map((f,i)=>`<article class="feature-row ${i%2?'reverse':''}">${f.image?`<img src="${esc(f.image)}" alt="${esc(f.title)}" loading="lazy">`:''}<div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div></article>`).join('')}${d.compatibility?`<details class="compatibility"><summary>Тохирох төхөөрөмжүүд · DJI-ийн жагсаалт</summary><p>${esc(d.compatibility)}</p></details>`:''}<p class="fine">Танилцуулгын зурагт тусдаа худалдаалагдах хэрэгсэл харагдаж болно. Тухайн багцад дагалдах зүйлсийг доорх жагсаалтаас харна уу.</p></section>`}
function showGalleryImage(button){const hero=document.querySelector('#detail-main-image');hero.src=button.dataset.image;document.querySelectorAll('.gallery-thumb').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))}
function detailJump(id){document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
function closeDetail(){document.querySelector('#detail').close();if(location.hash.startsWith('#product-'))history.replaceState(null,'',location.pathname+location.search)}
function usageGuide(p){const u=families[p.family]?.usage;if(!u)return '';const sample=p.category==='camera'||p.category==='drone'||p.category==='mic';return `<section class="usage-guide" aria-labelledby="usage-heading"><div class="eyebrow">ИНГЭЖ АШИГЛААРАЙ</div><h3 id="usage-heading">${esc(u.title)}</h3><div class="usage-layout"><div><h4>Юу хийж болох вэ?</h4><ul class="usage-ideas">${u.ideas.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="usage-highlight"><h4>Ямар үед илүү тохиромжтой вэ?</h4><p>${esc(u.highlight)}</p></div></div>${p.category==='mic'?'<p class="fine">Төхөөрөмжийн нийцэл, холболт болон хэрэгтэй микрофоны тоондоо тааруулж багцаа сонгоорой.</p>':''}${sample?`<div class="usage-sample"><div><h4>${p.category==='mic'?'Дууны':'Бичлэгийн'} жишээ сонирхож байна уу?</h4><p>Сонирхсон загвар, хэрэглээгээ бидэнд бичээрэй.</p></div><a class="button usage-sample-button" href="https://m.me/djicreatorhub?ref=${encodeURIComponent('sample_'+p.family+'_'+p.id)}" target="_blank" rel="noopener">${p.category==='mic'?'Дууны':'Бичлэгийн'} жишээ асуух</a></div>`:''}</section>`}
function openProduct(id,updateUrl=true){let p=products.find(p=>p.id===id);if(!p)return;detailProductId=id;let f=families[p.family]||{},specs=p.specs||f.specs||[],im=productImage(p),gallery=p.detail?.gallery||[],variants=products.filter(x=>x.family===p.family);document.querySelector('#detail-content').innerHTML=`<div class="detail-topline"><span>DJI CREATOR HUB</span><span>${labels[p.category]}</span></div><div class="detail-grid" id="detail-overview"><div class="detail-gallery"><div class="detail-image-wrap"><img id="detail-main-image" class="detail-image" src="${esc(gallery[0]||im)}" alt="${esc(p.name+' '+p.combo)}"></div>${gallery.length>1?`<div class="gallery-thumbs" aria-label="Бүтээгдэхүүний зургууд">${gallery.map((src,i)=>`<button class="gallery-thumb" data-image="${esc(src)}" onclick="showGalleryImage(this)" aria-label="Зураг ${i+1}" aria-pressed="${i===0}"><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}</div><div class="detail-buy"><div class="eyebrow">${labels[p.category]}</div><h2>${esc(p.name)}</h2><p class="detail-combo">${esc(p.combo)}</p>${stockBadge(p)}${variants.length>1?`<label class="variant-label">Багцаа сонгох<select onchange="openProduct(Number(this.value))">${variants.map(v=>`<option value="${v.id}" ${v.id===p.id?'selected':''}>${esc(v.combo)}${isSoldOut(v)?' — Дууссан':''}</option>`).join('')}</select></label>`:''}${priceMarkup(p)}${campaignGift(p)}${paymentNote()}${specs.length?`<ul class="detail-specs">${specs.map(v=>'<li>'+esc(v)+'</li>').join('')}</ul>`:''}${isSoldOut(p)?`<div class="product-order-actions">${preorderButton(p)}</div><p class="stock-preorder-note">Энэ өнгө, багц дууссан. Урьдчилсан захиалгын хугацаа, нөхцөлийг чатаар лавлаарай.</p>`:`<div class="product-order-actions"><button type="button" class="button dark" data-bank-order aria-controls="product-order" aria-expanded="false" onclick="showBankOrder()">Дансаар захиалах</button><a class="product-chat-order" href="https://m.me/djicreatorhub?ref=${encodeURIComponent('product_'+p.id)}" target="_blank" rel="noopener">Хуваан төлөх · Чатаар захиалах</a></div><p class="fine">Дансаар төлөх мэдээлэл сайт дотроо нээгдэнэ. Бэлэн эсэхийг чатаар лавлаарай.</p>`}</div></div>${bankOrderSection(p)}<nav class="detail-nav" aria-label="Бүтээгдэхүүний мэдээлэл"><button onclick="detailJump('detail-story')">Танилцуулга</button><button onclick="detailJump('detail-box')">Юу дагалдах вэ?</button><button onclick="detailJump('detail-use')">Хэрэглээ</button></nav>${productStory(p)}${boxContents(p)}<div id="detail-use">${usageGuide(p)||`<section class="accessory-use"><h3>Төхөөрөмждөө тохирохыг сонгоорой</h3><p>${esc(p.detail?.intro||'')}</p><a href="${esc(p.officialUrl)}" target="_blank" rel="noopener">DJI-ийн нийцэл, ашиглах заавар</a></section>`}</div><div class="order-card"><img src="assets/dino-dad.webp" alt="Камертай аав дино" class="order-dino"><div class="order-copy"><span class="eyebrow">DJI CREATOR HUB</span><h3>${isSoldOut(p)?'Урьдчилан захиалах уу?':'Бүтээхэд бэлэн үү?'}</h3><p>${esc(p.name)} · ${esc(p.combo)}</p>${isSoldOut(p)?preorderButton(p,'button order-button preorder-button'):`<button type="button" class="button order-button" data-bank-order aria-controls="product-order" aria-expanded="false" onclick="showBankOrder()">Дансаар захиалах</button>`}</div></div>`;const dialog=document.querySelector('#detail');if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.body.classList.add('detail-open');if(updateUrl&&location.hash!=='#product-'+id)history.pushState(null,'','#product-'+id)}
document.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>chooseCategory(b.dataset.cat)));document.querySelector('#search').addEventListener('input',render);document.querySelector('#sort').addEventListener('change',render);document.querySelector('.close').onclick=closeDetail;document.querySelector('#detail').addEventListener('click',e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetail()}});
Promise.all([fetch('products.json?v=20261201-mic-price').then(r=>r.json()),fetch('families.json?v=20261111-details').then(r=>r.json())]).then(([p,f])=>{products=p;families=f;render();renderWinterProducts();renderCampaignProducts();const match=location.hash.match(/^#product-(\d+)$/);if(match)openProduct(Number(match[1]),false);if(f['osmo-nano']?.image){const el=document.querySelector('#nano-feature');el.src=f['osmo-nano'].image;el.hidden=false}}).catch(()=>{document.querySelector('#count').textContent='Каталог ачаалж чадсангүй. Хуудсаа дахин ачаална уу.'});

// Load the third-party video only when the visitor chooses to watch it.
document.querySelector('#play-mimo')?.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent('https://www.facebook.com/reel/1162655969785264')+'&show_text=false&width=360';frame.title='DJI Creator Hub — DJI Mimo апп ашиглах заавар';frame.allow='autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';frame.allowFullscreen=true;frame.setAttribute('scrolling','no');document.querySelector('#mimo-player').replaceChildren(frame);});

document.querySelector('#play-tips-02')?.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent('https://www.facebook.com/reel/2270874897026375')+'&show_text=false&width=360';frame.title='DJI Creator Hub — Анхан суралцагчдын мэдэх хэрэгтэй зөвлөгөө';frame.allow='autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';frame.allowFullscreen=true;frame.setAttribute('scrolling','no');document.querySelector('#tips-02-player').replaceChildren(frame);});

document.querySelector('#play-tips-03')?.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent('https://www.facebook.com/reel/945332685101940')+'&show_text=false&width=360';frame.title='DJI Creator Hub — ActiveTrack гэж юу вэ?';frame.allow='autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';frame.allowFullscreen=true;frame.setAttribute('scrolling','no');document.querySelector('#tips-03-player').replaceChildren(frame);});

function renderWinterProducts(){
 const container=document.querySelector('#winter-products');
 if(!container||!products.length)return;
 container.innerHTML=[6,2,9,7].map(id=>products.find(p=>p.id===id)).filter(Boolean).map(p=>`<a class="banner-product-link" href="#product-${p.id}" aria-label="${esc(p.name+' '+p.combo)} дэлгэрэнгүй үзэх"><div class="featured-image"><img src="${esc(productImage(p))}" alt="${esc(p.name)}" width="240" height="200" loading="lazy"></div><strong>${esc(p.name)}</strong><span>${esc(p.combo)}</span><b class="banner-product-price">${money(currentPrice(p))}</b>${stockBadge(p)}<span class="banner-link-label">Багцтай танилцах</span></a>`).join('');
}
document.querySelector('#winter-products')?.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#product-"]');if(!link||!products.length)return;
 event.preventDefault();openProduct(Number(link.getAttribute('href').slice(9)));
});

function paymentNote(){return '<div class="payment-note"><img src="assets/dino-payment-note.svg" alt="" width="48" height="48" loading="lazy"><div>Лизинг болон хуваан төлөх апп-аар авахад төлөх дүн бага зэрэг өөрчлөгдөж болно.<span>Өөрт тохирох нөхцөлөө биднээс асуугаарай 💙</span></div></div>';}

document.querySelector('#detail').addEventListener('close',()=>document.body.classList.remove('detail-open'));
document.querySelector('#detail').addEventListener('cancel',e=>{e.preventDefault();closeDetail()});
window.addEventListener('popstate',()=>{const m=location.hash.match(/^#product-(\d+)$/);if(m)openProduct(Number(m[1]),false);else document.querySelector('#detail').close()});


// Keep direct bank orders on the selected product page.
function bankOrderSection(p){
  if(isSoldOut(p))return '';
  const productName=esc(p.name),combo=esc(p.combo),memo=esc('Утасны дугаар + '+p.name+' '+p.combo);
  const chat='https://m.me/djicreatorhub?ref=product_'+p.id;
  return `<section id="product-order" class="direct-pay product-order" hidden aria-labelledby="product-order-title">
    <div class="direct-pay-head"><div class="eyebrow">ДАНСААР ЗАХИАЛАХ</div><h3 id="product-order-title" tabindex="-1">Төлбөрийн мэдээлэл</h3><p>Дансаар төлөөд баримтаа чатаар илгээнэ. Баримтыг шалгасны дараа захиалгыг тань баталгаажуулна.</p></div>
    <div class="product-order-summary"><div><strong>${productName}</strong><span>${combo} · 1 ширхэг</span></div><div><span>Дансаар төлөх дүн</span><strong class="product-order-total">${money(currentPrice(p))}</strong></div></div>
    ${DjiCampaign.offerFor(p)?'<p class="bf-bank-expiry">🎁 Оригинал цүнх, тогтоогч, суурь гурвууланг нь бэлгэнд авна. Энэ дүн 11.27-ныг дуустал хүчинтэй. 11.28-наас үндсэн үнэ '+money(p.price)+' болно.</p>':''}
    <div class="direct-pay-grid">
      <article class="dp-card dp-bank"><span>ДАНСНЫ МЭДЭЭЛЭЛ</span><dl>
        <div><dt>Банк</dt><dd>М банк</dd></div>
        <div><dt>Дансны дугаар</dt><dd><b>9007312809</b><button type="button" class="dp-copy" data-copy="9007312809" aria-label="Дансны дугаар хуулах">Хуулах</button></dd></div>
        <div><dt>Хүлээн авагч</dt><dd>Вортекса фрейм хаб ХХК</dd></div>
        <div><dt>Гүйлгээний утга</dt><dd>${memo}</dd></div>
      </dl></article>
      <article class="dp-card dp-next"><span>ЗАХИАЛГАА БАТАЛГААЖУУЛАХ</span><ol><li>Дээрх дансанд ${money(currentPrice(p))} шилжүүлнэ</li><li>Гүйлгээний утгад утасны дугаар, бүтээгдэхүүний нэрээ бичнэ</li><li>Төлсөн баримтаа чатаар илгээнэ</li></ol><a class="dp-chat" href="${chat}" target="_blank" rel="noopener">Төлсөн баримтаа илгээх</a><p>Бид баримтыг шалгаад хүргэлтийг зохицуулна.</p></article>
    </div>
    <div class="product-order-installments"><div><h4>Хуваан төлөхөөр авах уу?</h4><p>Storepay, Pocket ZERO, Toki PayLater-ын захиалгыг чатаар авна.</p><p>Нэхэмжлэх болон төлөх дүнгээ чатаар баталгаажуулаарай.</p></div><a class="dp-chat" href="${chat}" target="_blank" rel="noopener">Хуваан төлөхөөр захиалах</a></div>
  </section>`;
}
function showBankOrder(){
  syncCampaign();
  const section=document.getElementById('product-order');
  if(!section)return;
  section.hidden=false;
  document.querySelectorAll('[data-bank-order]').forEach(button=>button.setAttribute('aria-expanded','true'));
  document.getElementById('product-order-title').focus({preventScroll:true});
  section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
}


// One price source for the banner, catalog, product detail and bank-order total.
function currentPrice(p){return DjiCampaign.priceFor(p)}
function priceMarkup(p){
  const offer=DjiCampaign.offerFor(p);
  if(!offer)return `<div class="price">${money(p.price)}</div>`;
  return `<div class="price bf-price"><del aria-label="Үндсэн үнэ ${money(p.price)}">${money(p.price)}</del><strong>${money(offer.price)}</strong><span class="bf-price-deadline">BLACK FRIDAY · 11.27-ныг дуустал</span></div>`;
}
function campaignGift(p){
  return DjiCampaign.offerFor(p)?'<div class="bf-product-gift"><strong>🎁 150,000₮-ийн бэлэгтэй</strong>Оригинал цүнх + тогтоогч + суурь</div>':'';
}
function renderCampaignProducts(){
  const container=document.getElementById('bf-sale-products');
  if(!container)return;
  if(!DjiCampaign.isActive()){container.replaceChildren();return;}
  container.innerHTML=[2,4,9,7].map(id=>products.find(p=>p.id===id)).filter(Boolean).map(p=>{
    const offer=DjiCampaign.offerFor(p);
    return `<a class="bf-sale-card" href="#product-${p.id}" aria-label="${esc(p.name+' '+p.combo)} — ${money(offer.price)}, дэлгэрэнгүй үзэх">
      <div class="bf-card-top"><span>−50,000₮</span><span>🎁 Бэлэгтэй</span></div>
      <img src="${esc(productImage(p))}" alt="${esc(p.name)}" width="300" height="180">
      <h2>${esc(p.name)}</h2><p class="bf-card-combo">${esc(p.combo)}${p.id===4?'<br>Хар · Pearl White':''}</p>
      <div class="bf-card-prices"><del>${money(offer.regular)}</del><strong>${money(offer.price)}</strong></div>
      <p class="bf-card-gift">Цүнх + тогтоогч + суурь</p>
      <span class="bf-card-link">Дэлгэрэнгүй үзэх <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </a>`;
  }).join('');
}
document.getElementById('bf-sale-products')?.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#product-"]');if(!link||!products.length)return;
  event.preventDefault();openProduct(Number(link.getAttribute('href').slice(9)));
});
let campaignActive;
let campaignBoundaryTimer;
function syncCampaign(){
  const active=DjiCampaign.isActive();
  const deadline=DjiCampaign.deadlineLabel();
  document.querySelectorAll('[data-campaign-deadline]').forEach(element=>{
    if(element.textContent!==deadline)element.textContent=deadline;
  });
  if(active===campaignActive)return;
  campaignActive=active;
  const campaign=document.getElementById('bf-sale'),winter=document.querySelector('.winter-offer');
  if(campaign)campaign.hidden=!active;
  if(winter)winter.hidden=active;
  document.documentElement.classList.toggle('bf-sale-active',active);
  renderCampaignProducts();
  if(!products.length)return;
  render();renderWinterProducts();
  // Refresh an already-open order as well, retaining the visitor's current position.
  const dialog=document.getElementById('detail');
  if(dialog.open&&detailProductId!==null){
    const scroll=dialog.scrollTop,bankOpen=document.getElementById('product-order')?.hidden===false;
    openProduct(detailProductId,false);
    if(bankOpen){
      const order=document.getElementById('product-order');if(order)order.hidden=false;
      document.querySelectorAll('[data-bank-order]').forEach(button=>button.setAttribute('aria-expanded','true'));
    }
    dialog.scrollTop=scroll;
  }
}
function scheduleCampaignBoundary(){
  clearTimeout(campaignBoundaryTimer);
  const next=DjiCampaign.nextBoundary();
  if(next!==null)campaignBoundaryTimer=setTimeout(()=>{syncCampaign();scheduleCampaignBoundary()},Math.min(2147483647,Math.max(0,next-Date.now()+20)));
}
function checkCampaign(){syncCampaign();scheduleCampaignBoundary()}
checkCampaign();
setInterval(checkCampaign,60000);
document.addEventListener('visibilitychange',checkCampaign);
window.addEventListener('pageshow',checkCampaign);
window.addEventListener('focus',checkCampaign);
