/* DJI Creator Hub — chat orders and M bank transfer. 2026-11-23 */
(function(){
  var HTML="<div class=\"section-heading\"><div><div class=\"eyebrow\">ТӨЛӨХӨД Ч ХЯЛБАР</div><h2>Өөрт тохирох<br>нөхцөлөөр.</h2></div><p>Төлбөрийн боломжоо сонгоод,<br>дэлгэрэнгүй нөхцөлийг биднээс асуугаарай.</p></div>\n<div class=\"payment-grid\">\n  <article class=\"payon\"><span>ЛИЗИНГ</span><h3>PayOn</h3><div class=\"payment-big\">0₮ <small>урьдчилгаа</small></div><p>24 сарын лизингийн боломж</p></article>\n  <article><span>ХУВААН ТӨЛӨХ</span><img class=\"pay-logo pay-logo-wide\" src=\"assets/logo-storepay.png\" alt=\"Storepay\"><h3>Storepay</h3><p>Загвараа сонгоод чатаар захиална. Нэхэмжлэх болон төлөх дүнгээ чатаар баталгаажуулаарай.</p><a href=\"https://m.me/djicreatorhub\" target=\"_blank\" rel=\"noopener\">Чатаар захиалах</a></article>\n  <article><span>ХУВААН ТӨЛӨХ</span><img class=\"pay-logo\" src=\"assets/logo-pocket.png\" alt=\"Pocket ZERO\"><h3>Pocket ZERO</h3><p>Загвараа сонгоод чатаар захиална. Нэхэмжлэх болон төлөх дүнгээ чатаар баталгаажуулаарай.</p><a href=\"https://m.me/djicreatorhub\" target=\"_blank\" rel=\"noopener\">Чатаар захиалах</a></article>\n  <article class=\"toki-paylater\"><span>ХУВААН ТӨЛӨХ</span><img class=\"pay-logo\" src=\"assets/logo-toki.svg\" alt=\"Toki\"><h3>Toki PayLater</h3><div class=\"payment-big\">0₮ <small>урьдчилгаа</small></div><p>Урьдчилгаагүй аваад, төлбөрөө 60 хоногт 4 хуваан төлөх боломжтой.</p><p>Загвараа сонгоод чатаар захиална. Нэхэмжлэх болон төлөх дүнгээ чатаар баталгаажуулаарай.</p><a href=\"https://m.me/djicreatorhub\" target=\"_blank\" rel=\"noopener\">Чатаар захиалах</a></article>\n</div>\n<div class=\"direct-pay\" aria-labelledby=\"direct-pay-title\">\n  <div class=\"direct-pay-head\"><div class=\"eyebrow\">ШУУД ЗАХИАЛГА</div><h3 id=\"direct-pay-title\">Зөвхөн дансаар төлөх</h3><p>Төлбөрөө хийсний дараа баримтаа Messenger-ээр илгээгээрэй. Бид захиалгыг тань баталгаажуулж, хүргэлтийг зохицуулна.</p></div>\n  <div class=\"direct-pay-grid\">\n    <article class=\"dp-card dp-bank\"><span>ДАНСААР</span>\n      <dl>\n        <div><dt>Банк</dt><dd>М банк</dd></div>\n        <div><dt>Дансны дугаар</dt><dd><b id=\"dp-acc\">9007312809</b><button type=\"button\" class=\"dp-copy\" data-copy=\"9007312809\" aria-label=\"Дансны дугаар хуулах\">Хуулах</button></dd></div>\n        <div><dt>Хүлээн авагч</dt><dd>Вортекса фрейм хаб ХХК</dd></div>\n        <div><dt>Гүйлгээний утга</dt><dd>Утасны дугаар + бүтээгдэхүүний нэр</dd></div>\n      </dl>\n    </article>\n    <article class=\"dp-card dp-next\"><span>ДАРААГИЙН АЛХАМ</span>\n      <ol><li>Дээрх дансанд төлбөрөө шилжүүлнэ</li><li>Баримтаа чатаар илгээнэ</li><li>Бид баталгаажуулаад хүргэнэ</li></ol>\n      <a class=\"dp-chat\" href=\"https://m.me/djicreatorhub\" target=\"_blank\" rel=\"noopener\">Баримт илгээх</a>\n      <p class=\"dp-contact\">📍 Central Mall, 4 давхар, 412 тоот<br>📞 6993-0666 · 6999-0107</p>\n    </article>\n  </div>\n</div>\n<p class=\"fine\">Санхүүжилт нь тухайн үйлчилгээний шалгуур, батлагдсан эрх болон хүчинтэй нөхцөлөөс хамаарна.</p>";
  function mount(){var p=document.getElementById('payment'); if(!p||p.getAttribute('data-dp'))return; p.innerHTML=HTML; p.setAttribute('data-dp','1');}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.dp-copy');
    if(!b||b.disabled)return;
    var value=b.getAttribute('data-copy');
    b.disabled=true;
    b.setAttribute('aria-live','polite');
    function report(ok){
      b.disabled=false;
      b.textContent=ok?'Хуулсан ✓':'Дахин оролдох';
      b.title=ok?'Дансны дугаар хуулагдлаа':'Хуулж чадсангүй. Дансны дугаарыг сонгож хуулна уу.';
      clearTimeout(b._copyTimer);
      b._copyTimer=setTimeout(function(){b.textContent='Хуулах';b.removeAttribute('title');},2000);
    }
    function fallback(){
      var input=document.createElement('textarea');
      input.value=value;input.readOnly=true;
      input.style.cssText='position:fixed;top:0;left:0;opacity:0';
      (b.closest('dialog[open]')||document.body).appendChild(input);input.select();
      var copied=false;
      try{copied=document.execCommand('copy');}catch(_){}
      input.remove();b.focus({preventScroll:true});report(copied);
    }
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(value).then(function(){report(true);},fallback);}
    else fallback();
  });
})();
