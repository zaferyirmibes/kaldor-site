/* KALDOR anasayfa.js – "Öne Çıkan Ürünler" sekmeli bölüm (urunblok_7 Kesici Uçlar + urunblok_8 Takım Tutucular yerine)
   Sekme ürünleri kategori sayfasından okunur; yalnız açılan sekmenin kategorisi yüklenir. Ürün değiştirmek için TABS dizisini düzenle. */
(function(){
  var TABS=[
    ['Kesici Uçlar','kesici-uclar',[['cnmg-torna-uclari','cnmg-celik-genel'],['dnmg-torna-uclari','dnmg-celik-genel'],['wnmg-torna-uclari','wnmg-celik-genel'],['kanal-uclari','mgmn-kanal-ucu-celik']]],
    ['Parmak Freze','parmak-frezeler',[['parmak-frezeler','kaldor-core-kati-karbur-parmak-freze-celik'],['parmak-frezeler','kaldor-pro-kati-karbur-parmak-freze-celik'],['parmak-frezeler','kaldor-core-kati-karbur-parmak-freze-paslanmaz'],['parmak-frezeler','kaldor-core-kati-karbur-parmak-freze-aluminyum']]],
    ['Takım Tutucular','tutucu',[['bt-40','pens-er-tutucu-core'],['bt-40','hidrolik-tutucu-core'],['bt-40','shrink-tutucu-core'],['bt-40','weldon-tutucu-core']]],
    ['Canlı Takımlar','bmt-canli-takimlar',[['bmt-canli-takimlar','bmt55-90-derece-radyal-canli-takim-dis'],['bmt-canli-takimlar','bmt55-0-derece-eksenel-canli-takim-dis'],['bmt-canli-takimlar','bmt65-90-derece-radyal-canli-takim-dis'],['bmt-canli-takimlar','bmt65-0-derece-eksenel-canli-takim-dis']]],
    ['Diş Tornalama','dis-uclari',[['dis-uclari','16er-metrik-dis-dis-ucu-celik'],['dis-uclari','16ir-metrik-ic-dis-ucu-celik'],['dis-uclari','dis-dis-ucu-60-kismi-profil'],['dis-uclari','11ir-metrik-ic-dis-ucu-celik']]]
  ];
  var ONER=['cnmg-celik-genel-isleme-yari-finis-torna-ucu','wnmg-celik-genel-isleme-yari-finis-torna-ucu','cnmg-paslanmaz-genel-isleme-yari-finis-torna-ucu','cnmg-dokme-demir-genel-isleme-torna-ucu-zk','snmm-celik-agir-kaba-torna-ucu','dnmg-paslanmaz-yari-finis-torna-ucu','cnmg-super-alasim-genel-isleme-yari-finis-torna-ucu','cnmg-sertlestirilmis-celik-genel-isleme-yari-finis-torna-ucu'];
  var IMGB='https://static.ticimax.cloud/cdn-cgi/image/width=358,quality=85/75802/uploads/urunresimleri/buyuk/';
  var CACHE={};
  function num(s){return parseFloat(String(s||'').replace(/[^\d,]/g,'').replace(',','.'))}
  function fmt(v){return v.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'}
  function cat(slug){if(!CACHE[slug])CACHE[slug]=fetch('/'+slug).then(function(r){return r.text()}).then(function(t){return new DOMParser().parseFromString(t,'text/html')});return CACHE[slug]}
  function card(p){
    var a=p.querySelector('a[href]'),href=a?a.getAttribute('href'):'#';
    var at=p.querySelector('a[title]'),nm=(at&&at.getAttribute('title'))||((p.querySelector('.productName')||{}).textContent||'').trim();
    var pf=/parmak-freze/.test(href);if(pf)nm=nm.replace(/^KALDOR\s+/,'').replace('Katı Karbür ','');
    var img='';[].some.call(p.querySelectorAll('img'),function(i){var s=i.getAttribute('data-original')||i.getAttribute('data-src')||i.getAttribute('src')||'';if(/resimleri\//i.test(s)){img=IMGB+s.split('/').pop().split('?')[0];return true}});
    var d=num((p.querySelector('.discountPriceSpan')||{}).textContent),r=num((p.querySelector('.regularPriceSpan')||{}).textContent);
    var oy=((p.querySelector('.productOnYazi')||{}).textContent||''),box=/10[’']lu kutu ile satılır/.test(oy),k=box?10:1,pr;
    if(!(d>0)||window.KTEKLIF!==false)pr='<div class="zp fs">Fiyat sorunuz</div>';
    else pr='<div class="zp">'+(r>d?'<s>'+fmt(r*k)+'</s> ':'')+fmt(d*k)+(pf?'<small>’dan</small>':'')+' <small>+ KDV'+(box?' · 10’lu kutu':'')+'</small></div>';
    var on=ONER.some(function(s){return href.indexOf(s)>=0});
    return '<a class="zc" href="'+href+'"><div class="zi">'+(img?'<img loading="lazy" src="'+img+'" alt="">':'')+(on?'<span class="zo"><b>★</b>ÖNERİLEN</span>':'')+'</div><div class="zn">'+nm+'</div>'+pr+'<span class="zb">Ölçü seç →</span></a>';
  }
  var css='#zf_onecikan{margin:40px auto 10px;box-sizing:border-box}#zf_onecikan .zh{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}#zf_onecikan .zt{font:700 24px/30px Manrope,Inter,sans-serif;color:#14284b}#zf_onecikan .za{font:600 13px Inter,sans-serif;color:#1f5fc4;text-decoration:none}#zf_onecikan .zf-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}#zf_onecikan .zf-tabs button{font:600 14px Inter,sans-serif;color:#14284b;background:#fff;border:1px solid #d6dde6;border-radius:4px;padding:8px 16px;cursor:pointer}#zf_onecikan .zf-tabs button.on{background:#14284b;color:#fff;border-color:#14284b}#zf_onecikan .zf-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;min-height:380px}@media(max-width:991px){#zf_onecikan .zf-grid{grid-template-columns:repeat(2,1fr)}#zf_onecikan{padding:0 16px}}#zf_onecikan .zc{display:flex;flex-direction:column;background:#fff;border:1px solid #e3e8ee;border-radius:4px;padding:14px;text-decoration:none;color:#14284b;font-family:Inter,sans-serif}#zf_onecikan .zc:hover{border-color:#b8c6d6}#zf_onecikan .zi{position:relative;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff}#zf_onecikan .zi img{width:100%;height:100%;object-fit:contain}#zf_onecikan .zo{position:absolute;left:6px;bottom:6px;display:inline-flex;gap:4px;background:#162B4D;color:#fff;font:700 11px/1 Inter,sans-serif;letter-spacing:.06em;padding:5px 8px;border-radius:3px}#zf_onecikan .zo b{color:#F2B33D}#zf_onecikan .zn{font-weight:600;font-size:15px;margin:10px 0 8px;min-height:40px}#zf_onecikan .zp{font-weight:700;font-size:20px;margin-top:auto}#zf_onecikan .zp small{font-weight:500;font-size:12px;color:#5b6b7c}#zf_onecikan .zp s{font-weight:500;font-size:13px;color:#8a94a3;margin-right:4px}#zf_onecikan .zp.fs{font-size:15px;color:#1f5fc4}#zf_onecikan .zb{align-self:flex-end;margin-top:10px;background:#14284b;color:#fff;font-size:13px;font-weight:600;padding:8px 14px;border-radius:4px}#zf_onecikan .zl{grid-column:1/-1;font:500 14px Inter,sans-serif;color:#64748B;padding:40px 0;text-align:center}';
  var tries=0;
  function init(){
    if(document.getElementById('zf_onecikan'))return;
    var b7=document.getElementById('urunblok_7'),b8=document.getElementById('urunblok_8');if(!b7){if(++tries<40)setTimeout(init,250);return}
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var sec=document.createElement('section');sec.id='zf_onecikan';
    sec.innerHTML='<div class="zh"><div class="zt">Öne Çıkan Ürünler</div><a class="za" href="/'+TABS[0][1]+'">Tümünü Gör →</a></div><div class="zf-tabs">'+TABS.map(function(t,i){return '<button type="button" data-i="'+i+'">'+t[0]+'</button>'}).join('')+'</div><div class="zf-grid"></div>';
    b7.parentNode.insertBefore(sec,b7);b7.style.display='none';if(b8)b8.style.display='none';var b9=document.getElementById('urunblok_9');if(b9)b9.style.display='none';/* BMT bloğu: Canlı Takımlar sekmesiyle tekrar etmesin (2026-12-09) */
    var grid=sec.querySelector('.zf-grid'),tabs=sec.querySelector('.zf-tabs'),za=sec.querySelector('.za'),cur=-1;
    function show(i){cur=i;za.setAttribute('href','/'+TABS[i][1]);[].forEach.call(tabs.querySelectorAll('button'),function(b,j){b.classList.toggle('on',j==i)});
      grid.innerHTML='<div class="zl">Yükleniyor…</div>';
      var L=TABS[i][2],slugs=L.map(function(x){return x[0]}).filter(function(v,k,a){return a.indexOf(v)===k});
      Promise.all(slugs.map(cat)).then(function(){return Promise.all(L.map(function(x){return cat(x[0]).then(function(d){return [].find.call(d.querySelectorAll('.productItem'),function(p){var a=p.querySelector('a[href]');return a&&a.getAttribute('href').indexOf(x[1])>=0})})}))}).then(function(ps){if(cur!==i)return;var h=ps.filter(Boolean).map(card).join('');grid.innerHTML=h||'<div class="zl">Ürünler yüklenemedi.</div>'}).catch(function(){if(cur===i)grid.innerHTML='<div class="zl">Ürünler yüklenemedi.</div>'});
    }
    tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(b){e.preventDefault();show(+b.dataset.i)}});
    function fit(){var ref=[].find.call(document.querySelectorAll('[id^=urunblok_]'),function(e){return e!==b7&&e!==b8&&e.offsetHeight>0&&e.querySelector('.ticiContainer,.container')});if(!ref)return;var w=(ref.querySelector('.ticiContainer,.container')||ref).getBoundingClientRect(),p=sec.parentElement.getBoundingClientRect();if(w.width>0){sec.style.width=w.width+'px';sec.style.marginLeft=(w.left-p.left)+'px'}}
    fit();window.addEventListener('resize',fit);window.addEventListener('load',fit);
    show(0);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* v2: ikon şeridi — ürünü canlı olan gruplar (Yakında kaldırılır, sayfaya bağlanır) */
(function(){
  var L={'Freze Uçları':'/freze-uclari','Karbür Frezeler':'/parmak-frezeler','Karbür Matkaplar':'/karbur-matkaplar'};
  function fx(){var n=0;Object.keys(L).forEach(function(t){var a=document.querySelector('a[title="'+t+'"]');if(!a)return;a.href=L[t];a.classList.remove('soon');var b=a.querySelector('em.kb');if(b)b.remove();n++});return n}
  if(!fx())document.addEventListener('DOMContentLoaded',fx);
  window.addEventListener('load',fx);
})();
