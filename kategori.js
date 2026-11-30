/* KALDOR kategori.js – Ticimax "Kategori" script alanından taşındı */
(function(){var s=document.createElement("style");s.textContent="\n/* KATEGORI BASLIK v16 — adim adim uc secici */\n.CategoryBody .categoryName{text-align:left!important;padding:26px 36px 0!important;margin:0!important;background:#fff}\n.CategoryBody .categoryName h1{font:700 26px/32px Manrope,Inter,sans-serif!important;color:#0E1A2B;margin:0!important;text-align:left!important}\n.CategoryBody .categoryName span{display:none!important}\n.CategoryBody .CateTop{background:#fff!important;border-top:1px solid #E6E9EF;border-bottom:1px solid #E6E9EF;padding-top:10px!important;padding-bottom:10px!important;margin-top:18px}\n.ksel{padding:16px 36px 10px;border-bottom:1px solid #E6E9EF;margin-bottom:22px;font-family:Inter,sans-serif}\n.ksel .st{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}\n.ksel .st[hidden]{display:none}\n.ksel .sl{font:600 10.5px Inter;letter-spacing:.6px;text-transform:uppercase;color:#6B7688;width:184px;flex:none;white-space:nowrap}\n.ksel .sl i{font-style:normal;display:inline-block;width:18px;height:18px;border-radius:50%;background:#0E1A2B;color:#fff;font:700 10px/18px Inter;text-align:center;margin-right:8px;letter-spacing:0}\n.ksel .sl i.e{background:none}\n.ksel .b{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:36px;width:140px;padding:0 8px;border:1px solid #E6E9EE;border-radius:8px;background:#F8F9FB;font:600 13px Inter;color:#1B2638;text-decoration:none;white-space:nowrap;box-sizing:border-box;transition:border-color .15s,background .15s;cursor:pointer}\n.ksel .b.fm{width:102px}\n.ksel a.b:hover{border-color:#0E1A2B;background:#F2F4F7}\n.ksel .op a.b.on{background:#0E1A2B;border-color:#0E1A2B;color:#fff}\n.ksel a.b.on{border-color:#0E1A2B;box-shadow:inset 0 0 0 1px #0E1A2B;background:#fff}\n.ksel .b.soon{color:#9AA3B2;border-style:dashed;background:transparent;cursor:default;width:auto;min-width:140px;padding:0 12px}.ksel .b.soon small{font:600 9.5px Inter;color:#B0B7C3}\n.ksel .b.off{opacity:.3;pointer-events:none}\n.ksel .b q{quotes:none;width:20px;height:20px;border-radius:5px;color:#fff;font:700 11px/20px Inter;text-align:center;flex:none}\n.ksel .b svg{width:20px;height:20px;flex:none}.ksel .b svg *{fill:#C9A24B;stroke:#8A6D25;stroke-width:1}.ksel .b svg .h{fill:#fff;stroke:#8A6D25;stroke-width:.8}\n.ksel .gl{font:600 10.5px Inter;letter-spacing:.6px;color:#8A94A6;width:62px;flex:none}\n.ksel .br{flex-basis:100%;height:0}\n.ksel .ind{width:184px;flex:none}\n.CategoryBody.kselOn .CateTop,.CategoryBody.kselOn .FiltreicerikAlan,.CategoryBody.kselOn .mobilFilterOpenBtn,.CategoryBody.kselOn .brandlistselection{display:none!important}\n@media (max-width:767px){.CategoryBody .categoryName{padding:18px 16px 0!important}.CategoryBody .categoryName h1{font-size:22px!important;line-height:28px!important}.ksel{padding:12px 16px 0}.ksel .st{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.ksel .st::-webkit-scrollbar{display:none}.ksel .sl{width:auto;margin-right:4px}.ksel .sl b{display:none}.ksel .br,.ksel .ind{display:none}.ksel .b{width:auto;min-width:96px;flex:none;padding:0 12px}.ksel .gl{width:auto}}\n.ksel .st.top{align-items:flex-start}.ksel .st.top .sl{line-height:36px}\n.ksel .st.rv{animation:kselIn .18s ease-out}\n@keyframes kselIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}\n.ProductList.kld{opacity:.4;transition:opacity .15s;pointer-events:none}\n.kselEmpty{padding:40px 36px;font:500 14px Inter;color:#6B7688}\n";(document.head||document.documentElement).appendChild(s)})();
;
(function(){
/* KATEGORI BASLIK v14 — adim adim uc secici, SAYFA YENILEMEDEN (fetch + liste degisimi + history). Filtre: ?filtre=td-3|M;td-4|I */
function rh(s){return '<polygon transform="rotate(35 12 12)" points="2,12 12,'+(12-s)+' 22,12 12,'+(12+s)+'"/><circle class="h" cx="12" cy="12" r="2.1"/>'}
var SH={C:rh(8.4),D:rh(5.2),V:rh(3.2),W:'<path d="M12 3Q18.5 9 21.5 19Q12 21.5 2.5 19Q5.5 9 12 3Z"/><circle class="h" cx="12" cy="13.6" r="2.3"/>',T:'<polygon points="12,3 22,20 2,20"/><circle class="h" cx="12" cy="14.4" r="2.1"/>',S:'<rect x="4" y="4" width="16" height="16"/><circle class="h" cx="12" cy="12" r="2.4"/>',K:'<rect x="2" y="8" width="20" height="8"/>'};
var NEG=[['CNMG','cnmg-torna-uclari','C'],['DNMG','dnmg-torna-uclari','D'],['VNMG','vnmg-torna-uclari','V'],['WNMG','wnmg-torna-uclari','W'],['TNMG','tnmg','T'],['SNMG','snmg','S']];
var POZ=[['CCMT','ccmt-torna-uclari','C'],['DCMT','dcmt-torna-uclari','D'],['TCMT','tcmt','T'],['VBMT','vbmt','V'],['CCGX','ccgx','C'],['DCGX','dcgx','D'],['VCGX','vcgx','V']];
var KAN=[['MGMN','kanal-uclari','K']];
var MAT=[['P','#1F6FD1','Çelik',1],['M','#E0A800','Paslanmaz',2],['K','#D9342B','Döküm',3],['N','#2E9E4F','Alüminyum',4],['S','#E07B1A','Süper Alaşım',5]];
var ISL=[['Kaba',6],['Orta / Genel',7],['Finiş',8]];
var FORMS=NEG.concat(POZ),TITLE={'kesici-uclar':'Kesici Uçlar','torna-uclari':'Torna Uçları','kanal-uclari':'Kanal Uçları','negatif-torna-uclari':'Negatif Torna Uçları','pozitif-torna-uclari':'Pozitif Torna Uçları'};
function parse(){var p=location.pathname.replace(/^\/|\/$/g,'').toLowerCase(),f=null;FORMS.forEach(function(x){if(x[1]===p)f=x[0]});var op=p==='kanal-uclari'?'kanal':(f||['torna-uclari','negatif-torna-uclari','pozitif-torna-uclari'].indexOf(p)>=0)?'torna':null;var fq=decodeURIComponent((location.search.match(/[?&]filtre=([^&]*)/)||[])[1]||'');return {p:p,op:op,f:f,m:+((fq.match(/td-3\|(\d+)/)||[])[1]||0),i:+((fq.match(/td-4\|(\d+)/)||[])[1]||0)}}
var S=parse();
if(S.p!=='kesici-uclar'&&!S.op)return;
function q(s){var a=[];if(s.m)a.push('td-3|'+s.m);if(s.i&&s.op==='torna')a.push('td-4|'+s.i);return a.length?'?filtre='+a.join(';'):''}
function slug(s){if(s.f){var r;FORMS.forEach(function(x){if(x[0]===s.f)r=x[1]});return r}return s.op==='kanal'?'kanal-uclari':s.op==='torna'?(S0p(s)):'kesici-uclar'}
function S0p(s){return (s.p==='negatif-torna-uclari'||s.p==='pozitif-torna-uclari')&&!s.f?s.p:'torna-uclari'}
function url(s){return '/'+slug(s)+q(s)}
var box,el,avail=null,cache={},seq=0;
function chip(x){var on=S.f===x[0]||(x[0]==='MGMN'&&S.op==='kanal');return '<a class="b fm'+(on?' on':'')+(avail&&!on&&x[0]!=='MGMN'&&!avail[x[0]]?' off':'')+'" data-f="'+x[0]+'" href="/'+x[1]+'"><svg viewBox="0 0 24 24">'+SH[x[2]]+'</svg>'+x[0]+'</a>'}
function render(rv){
 var h='<div class="st op"><span class="sl"><i>1</i>Operasyon <b>seç</b></span><a class="b'+(S.op==='torna'?' on':'')+'" data-op="torna" href="/torna-uclari">Torna</a><a class="b'+(S.op==='kanal'?' on':'')+'" data-op="kanal" href="/kanal-uclari">Kanal · Kesme</a><span class="b soon">Freze <small>YAKINDA</small></span><span class="b soon">Diş <small>YAKINDA</small></span></div>';
 var c=rv?' rv':'';
 if(S.op){
  h+='<div class="st'+c+'"><span class="sl"><i>2</i>Malzeme <b>seç</b></span>'+MAT.map(function(x){return '<a class="b mt'+(S.m===x[3]?' on':'')+'" data-m="'+x[3]+'"><q style="background:'+x[1]+'">'+x[0]+'</q>'+x[2]+'</a>'}).join('')+'</div>';
  if(S.op==='torna')h+='<div class="st'+c+'"><span class="sl"><i>3</i>İşlem <b>seç</b></span>'+ISL.map(function(x){return '<a class="b'+(S.i===x[1]?' on':'')+'" data-i="'+x[1]+'">'+x[0]+'</a>'}).join('')+'</div>';
  h+='<div class="st s3'+c+'"><span class="sl"><i>'+(S.op==='torna'?4:3)+'</i>Uç tipi <b>seç</b></span>'+(S.op==='kanal'?'<span class="gl">KANAL</span>'+KAN.map(chip).join(''):'<span class="gl">NEGATİF</span>'+NEG.map(chip).join('')+'</div><div class="st s3'+c+'"><span class="sl"></span><span class="gl">POZİTİF</span>'+POZ.map(chip).join(''))+'</div>';
 }
 el.innerHTML=h;
}
function getList(u){if(cache[u])return Promise.resolve(cache[u]);var items=[],names={},pg=1;function nx(){return fetch(u+(u.indexOf('?')>=0?'&':'?')+'sayfa='+pg).then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');var it=d.querySelectorAll('.ProductList .ItemOrj');[].forEach.call(it,function(e){items.push(e.outerHTML);var n=e.querySelector('.productName');if(n)names[n.textContent.trim().split(' ')[0]]=1});var h1=d.querySelector('.categoryName h1');if(pg===1)items.title=h1?h1.textContent.trim():'';if(it.length>=24&&pg<5){pg++;return nx()}items.names=names;return cache[u]=items})}return nx()}
function updAvail(){if(S.op!=='torna'||(!S.m&&!S.i)){avail=null;return Promise.resolve()}var u='/torna-uclari'+q(S);return getList(u).then(function(l){avail=l.names})}
function go(push,rv){box.setAttribute('data-kgo','1');var my=++seq,u=url(S);render(rv);box.classList.add('kld');
 Promise.all([getList(u),updAvail()]).then(function(r){if(my!==seq)return;var l=r[0];box.querySelectorAll('.ItemOrj').forEach(function(x){x.remove()});var em=document.querySelector('.kselEmpty');if(em)em.remove();
  box.insertAdjacentHTML('afterbegin',l.join(''));[].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
  if(!l.length)box.insertAdjacentHTML('beforebegin','<div class="kselEmpty">Seçiminize uygun uç bulunamadı — bir seçimi kaldırmayı deneyin.</div>');
  var h1=document.querySelector('.categoryName h1');var t=S.f||TITLE[slug(S)]||l.title||'';if(h1&&t)h1.textContent=t;if(t)document.title=t+' | takimburada.com';
  box.classList.remove('kld');render(false);
  if(push)history.pushState({ks:1},'',u);
 }).catch(function(){location.href=u});
}
/* HIZLI FILTRE v1 (2026-10-20): ayni kategoride Malzeme/Islem secimi Ticimax'in kendi filtresiyle (~0,15 sn) */
function fast(b){if(box.getAttribute('data-kgo')||!window.setFilter)return false;var cur=location.pathname.replace(/^\/|\/$/g,'').toLowerCase();if(cur!==slug(S))return false;var id=b.dataset.m?'3':'4',want=b.dataset.m?S.m:S.i;var lis=[].filter.call(document.querySelectorAll('li.liFiltreElement'),function(l){return l.dataset.type==='tdetay'&&l.dataset.id===id});if(!lis.length)return false;var qq=[];lis.forEach(function(l){if(l.classList.contains('selected')!==(+l.dataset.value===want))qq.push(l)});box.removeAttribute('data-kso');render(false);box.classList.add('kld');(function nx(){var l=qq.shift();if(!l){box.classList.remove('kld');updAvail().then(function(){render(false)});return}var s0=location.search,n=0;window.setFilter(l);(function w(){if(location.search!==s0||++n>40)setTimeout(nx,40);else setTimeout(w,60)})()})();return true}
function init(){
 var cn=document.querySelector('.categoryName');box=document.querySelector('.ProductList');if(!cn||!box||document.querySelector('.ksel'))return;
 document.body.classList.add('kselOn');
 el=document.createElement('div');el.className='ksel';cn.parentNode.insertBefore(el,cn.nextSibling);
 render(false);updAvail().then(function(){render(false)});
 [].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
 new MutationObserver(function(ms){if(!box.getAttribute('data-kso'))return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.classList&&n.classList.contains('ItemOrj')&&!n.getAttribute('data-ks'))n.remove()})})}).observe(box,{childList:true});
 el.addEventListener('click',function(e){var b=e.target.closest('a.b');if(!b)return;e.preventDefault();if(b.classList.contains('off'))return;
  box.setAttribute('data-kso','1');var was=S.op;
  if(b.dataset.op){S.op=S.op===b.dataset.op?null:b.dataset.op;S.f=null;S.p='';if(S.op==='kanal')S.i=0;if(!S.op){S.m=0;S.i=0}}
  else if(b.dataset.m){S.m=S.m===+b.dataset.m?0:+b.dataset.m}
  else if(b.dataset.i){S.i=S.i===+b.dataset.i?0:+b.dataset.i}
  else if(b.dataset.f){if(b.dataset.f==='MGMN')return;S.f=S.f===b.dataset.f?null:b.dataset.f;S.p=''}
  if((b.dataset.m||b.dataset.i)&&fast(b))return;go(true,!!(S.op&&!was));
 });
 window.addEventListener('popstate',function(){S=parse();box.setAttribute('data-kso','1');go(false)});
}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
setTimeout(init,800);
})();
;
(function(){
/* TAKIM SECICI v3 (tahrikli-takimlar / statik-takimlar da) — Torna Takımları (/takimlar): 1 Takım tipi seç > 2 Taret (BMT) seç > 3 Uygulama seç; sayfa yenilemeden. BMT filtresi ?bmt=55 (ürün adından, istemci tarafı) */
var T={canli:{ad:'Canlı Takım',slug:'bmt-canli-takimlar',subs:[['Eksenel (0°)','bmt-0-derece-eksenel-canli-takimlar'],['Radyal (90°)','bmt-90-derece-radyal-canli-takimlar'],['Çift çıkışlı','bmt-cift-cikisli-canli-takimlar']]},statik:{ad:'Statik Blok',slug:'bmt-statik-takimlar',subs:[['Dış çap','bmt-dis-cap-tutucular'],['İç çap','bmt-ic-cap-bara-tutucular'],['Alın','bmt-alin-tutucular'],['Çok yönlü','bmt-cok-yonlu-tutucular']]}};
var SIZES=[40,45,55,60,65,68,75];
function parse(){var p=location.pathname.replace(/^\/|\/$/g,'').toLowerCase(),t=null,s=null;var AL={'tahrikli-takimlar':'canli','statik-takimlar':'statik'};if(AL[p])t=AL[p];Object.keys(T).forEach(function(k){if(T[k].slug===p)t=k;T[k].subs.forEach(function(x){if(x[1]===p){t=k;s=x[1]}})});return {p:p,t:t,s:s,b:+((location.search.match(/[?&]bmt=(\d+)/)||[])[1]||0)}}
var S=parse();
if(S.p!=='takimlar'&&!S.t)return;
function slug(s){return s.s||(s.t?T[s.t].slug:'takimlar')}
function url(s){return '/'+slug(s)+(s.b?'?bmt='+s.b:'')}
var TITLE={'bmt-canli-takimlar':'Canlı Takımlar','bmt-statik-takimlar':'Statik Taret Blokları'};Object.keys(T).forEach(function(k){T[k].subs.forEach(function(x){TITLE[x[1]]=(k==='canli'?'Canlı Takım · ':'Statik Blok · ')+x[0]})});function ttl(){var k=slug(S);return k==='takimlar'?(S.b?'BMT'+S.b+' Takımlar':'Torna Takımları'):(S.b?'BMT'+S.b:'BMT')+' '+TITLE[k]}
var box,el,cache={},seq=0,szAv=null,subAv=null;
function bm(n){var m=n.match(/BMT\s?(\d+)/);return m?+m[1]:0}
function getList(u){if(cache[u])return Promise.resolve(cache[u]);var items=[],pg=1;function nx(){return fetch(u+'?sayfa='+pg).then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');var it=d.querySelectorAll('.ProductList .ItemOrj');[].forEach.call(it,function(e){var n=e.querySelector('.productName');items.push({h:e.outerHTML,b:bm(n?n.textContent:'')})});if(it.length>=24&&pg<6){pg++;return nx()}return cache[u]=items})}return nx()}
function render(rv){var c=rv?' rv':'';
 var h='<div class="st op"><span class="sl"><i>1</i>Takım tipi <b>seç</b></span>'+Object.keys(T).map(function(k){return '<a class="b'+(S.t===k?' on':'')+'" data-t="'+k+'" href="/'+T[k].slug+'">'+T[k].ad+'</a>'}).join('')+'<span class="b soon">Standart Kater <small>YAKINDA</small></span><a class="b" href="/kayar-otomat">Kayar Otomat</a></div>';
 if(S.t){
  h+='<div class="st'+c+'"><span class="sl"><i>2</i>Taret <b>seç</b></span>'+SIZES.map(function(z){var on=S.b===z;return '<a class="b fm'+(on?' on':'')+(szAv&&!on&&!szAv[z]?' off':'')+'" data-b="'+z+'">BMT'+z+'</a>'}).join('')+'</div>';
  h+='<div class="st'+c+'"><span class="sl"><i>3</i>Uygulama <b>seç</b></span>'+T[S.t].subs.map(function(x){var on=S.s===x[1];return '<a class="b'+(on?' on':'')+(subAv&&!on&&!subAv[x[1]]?' off':'')+'" data-s="'+x[1]+'" href="/'+x[1]+'">'+x[0]+'</a>'}).join('')+'</div>';
 }
 el.innerHTML=h;
}
function avail(){if(!S.t)return Promise.resolve();var tl=getList('/'+T[S.t].slug).then(function(l){szAv={};l.forEach(function(x){szAv[x.b]=1})});var sl=S.b?Promise.all(T[S.t].subs.map(function(x){return getList('/'+x[1]).then(function(l){return [x[1],l.some(function(y){return y.b===S.b})]})})).then(function(r){subAv={};r.forEach(function(x){if(x[1])subAv[x[0]]=1})}):Promise.resolve(subAv=null);return Promise.all([tl,sl])}
function go(push,rv){var my=++seq,u=url(S);render(rv);box.classList.add('kld');
 Promise.all([getList('/'+slug(S)),avail()]).then(function(r){if(my!==seq)return;var l=r[0].filter(function(x){return !S.b||x.b===S.b});
  box.querySelectorAll('.ItemOrj').forEach(function(x){x.remove()});var em=document.querySelector('.kselEmpty');if(em)em.remove();
  box.insertAdjacentHTML('afterbegin',l.map(function(x){return x.h}).join(''));[].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
  if(!l.length)box.insertAdjacentHTML('beforebegin','<div class="kselEmpty">Seçiminize uygun takım bulunamadı — bir seçimi kaldırmayı deneyin.</div>');
  var h1=document.querySelector('.categoryName h1'),t=ttl();if(h1&&t)h1.textContent=t;if(t)document.title=t+' | takimburada.com';
  box.classList.remove('kld');render(false);if(push)history.pushState({ks:1},'',u);
 }).catch(function(){location.href=u});
}
function init(){
 var cn=document.querySelector('.categoryName');box=document.querySelector('.ProductList');if(!cn||!box||document.querySelector('.ksel'))return;
 document.body.classList.add('kselOn');var h0=document.querySelector('.categoryName h1');if(h0)h0.textContent=ttl();el=document.createElement('div');el.className='ksel';cn.parentNode.insertBefore(el,cn.nextSibling);
 [].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
 new MutationObserver(function(ms){if(!box.getAttribute('data-kso'))return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.classList&&n.classList.contains('ItemOrj')&&!n.getAttribute('data-ks'))n.remove()})})}).observe(box,{childList:true});
 if(S.b){box.setAttribute('data-kso','1');go(false)}else{render(false);avail().then(function(){render(false)})}
 el.addEventListener('click',function(e){var b=e.target.closest('a.b');if(!b)return;e.preventDefault();if(b.classList.contains('off'))return;
  box.setAttribute('data-kso','1');var was=S.t;
  if(b.dataset.t){S.t=S.t===b.dataset.t?null:b.dataset.t;S.s=null;if(!S.t)S.b=0;szAv=subAv=null}
  else if(b.dataset.b){S.b=S.b===+b.dataset.b?0:+b.dataset.b;subAv=null}
  else if(b.dataset.s){S.s=S.s===b.dataset.s?null:b.dataset.s}
  go(true,!!(S.t&&!was));
 });
 window.addEventListener('popstate',function(){S=parse();szAv=subAv=null;box.setAttribute('data-kso','1');go(false)});
}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
setTimeout(init,800);
})();
;
(function(){
/* TUTUCU SECICI v3 — Takım Tutucular: 1 Bağlantı seç (BT/BBT/SK/HSK-A) > 2 Boyut seç > 3 Bağlama tipi seç; sayfa yenilemeden. Veri: /tutucu listesi (ürün adından sınıflandırma, Capto hariç) */
var FAM=[['BT','BT','bt',[30,40,50]],['BBT','BBT','bbt',[40,50]],['SK','SK','sk',[40,50]],['HSK','HSK-A','hsk',[63,100]]];
var SZS={BT30:'bt-30',BT40:'bt-40',BT50:'bt-50',BBT40:'bbt40',BBT50:'bbt50',SK40:'sk-40',SK50:'sk-50',HSK63:'hsk-a-63',HSK100:'hsk-a-100'};
var TIP=[['pens','ER Pens',/Pens ER|ER Pens|Pens Başlığı ER|ER Mini/i],['gsk','GSK Pens',/GSK/i],['hidrolik','Hidrolik',/Hidrolik/i],['shrink','Shrink',/Shrink/i],['weldon','Weldon',/Weldon/i],['malafa','Malafa',/Malafa/i],['vidali','Vidalı',/Vidal/i],['bilyali','Bilyalı',/Bilyal/i],['kilavuz','Kılavuz',/Kılavuz/i]];
var CAT={'BT30':{pens:'bt-30-pens-er',hidrolik:'bt-30-hidrolik',shrink:'bt-30-shrink',bilyali:'bt-30-bilyali'},'BT40':{pens:'bt-40-pens-er',weldon:'bt-40-weldon',hidrolik:'bt-40-hidrolik',shrink:'bt-40-shrink',malafa:'bt-40-alin-kamali-malafa',vidali:'bt-40-vidali',bilyali:'bt-40-bilyali-tutucular'},'BT50':{pens:'bt-50-pens-er',weldon:'bt-50-weldon',hidrolik:'bt-50-hidrolik',shrink:'bt-50-shrink',malafa:'bt-50-alin-kamali-malafa',vidali:'bt-50-vidali-tutucular',bilyali:'bt-50-bilyali-tutucular'},'BBT40':{pens:'bbt40-pens-er',weldon:'bbt40-weldon',hidrolik:'bbt40-hidrolik',shrink:'bbt40-shrink',malafa:'bbt40-alin-kamali-malafa',vidali:'bbt40-vidali'},'BBT50':{pens:'bbt50-pens-er',weldon:'bbt50-weldon',hidrolik:'bbt50-hidrolik',shrink:'bbt50-shrink',malafa:'bbt50-alin-kamali-malafa',vidali:'bbt50-vidali'},'SK40':{pens:'sk-40-pens-er',weldon:'sk-40-weldon',hidrolik:'sk-40-hidrolik-tutucular',shrink:'sk-40-shrink',malafa:'sk-40-alin-kamali-malafa',vidali:'sk-40-vidali',bilyali:'sk-40-bilyali-tutucular'},'SK50':{pens:'sk-50-pens-er',weldon:'sk-50-weldon',hidrolik:'sk-50-hidrolik',shrink:'sk-50-shrink',malafa:'sk-50-alin-kamali-malafa',vidali:'sk-50-vidali',bilyali:'sk-50-bilyali'},'HSK63':{pens:'hsk-a-63-pens-er',weldon:'hsk-a-63-weldon',hidrolik:'hsk-a-63-hidrolik',shrink:'hsk-a-63-shrink',malafa:'hsk-a-63-alin-kamali-malafa',vidali:'hsk-a-63-vidali',bilyali:'hsk-a-63-bilyali'},'HSK100':{pens:'hsk-a-100-pens-er',weldon:'hsk-a-100-weldon',hidrolik:'hsk-a-100-hidrolik',shrink:'hsk-a-100-shrink',malafa:'hsk-a-100-alin-kamali-malafa',vidali:'hsk-a-100-vidali',bilyali:'hsk-a-100-bilyali'}};
var p0=location.pathname.replace(/^\/|\/$/g,'').toLowerCase();
function parse(){var p=location.pathname.replace(/^\/|\/$/g,'').toLowerCase(),f=null,z=0,t=(location.search.match(/[?&]tip=([a-z]+)/)||[])[1]||null;
 FAM.forEach(function(x){if(x[2]===p)f=x[0]});
 Object.keys(SZS).forEach(function(k){if(SZS[k]===p||p.indexOf(SZS[k]+'-')===0){f=k.replace(/\d+$/,'');z=+k.replace(/\D+/,'');}});
 Object.keys(CAT).forEach(function(k){Object.keys(CAT[k]).forEach(function(tt){if(CAT[k][tt]===p){f=k.replace(/\d+$/,'');z=+k.replace(/\D+/,'');t=tt}})});
 if(!t&&z){if(/gsk/.test(p))t='gsk';else if(/mini/.test(p))t='pens'}
 return {p:p,f:f,z:z,t:t}}
var S=parse();
if(S.p!=='tutucu'&&!S.f)return;
function famRow(f){var r;FAM.forEach(function(x){if(x[0]===f)r=x});return r}
function url(s){var k=s.f&&s.z?s.f+s.z:null;if(k&&s.t&&CAT[k][s.t])return '/'+CAT[k][s.t];var base=k?SZS[k]:(s.f?famRow(s.f)[2]:'tutucu');return '/'+base+(s.t?'?tip='+s.t:'')}
function ttl(){var a=S.f?(famRow(S.f)[1]+(S.z?S.z:'')):'';var t='';TIP.forEach(function(x){if(x[0]===S.t)t=x[1]});return a||t?((a?a+' ':'')+(t?t+' ':'')+'Tutucular').replace(/^ER Pens Tutucular$/,'ER Pens Tutucular'):'Takım Tutucular'}
var box,el,seq=0,ALL=null,loading=null;
function cls(n){var m=n.match(/^(BBT|BT|SK|HSK)-?A?\s?(\d+)/i);var t=null;for(var i=0;i<TIP.length;i++){if(TIP[i][0]==='pens'&&/Bilyal/i.test(n))continue;if(TIP[i][2].test(n)){t=TIP[i][0];break}}return {f:m?m[1].toUpperCase():null,z:m?+m[2]:0,t:t}}
function load(){if(ALL)return Promise.resolve(ALL);if(loading)return loading;var items=[],pg=1;function nx(){return fetch('/tutucu?sayfa='+pg).then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');var it=d.querySelectorAll('.ProductList .ItemOrj');[].forEach.call(it,function(e){var n=(e.querySelector('.productName')||{}).textContent||'';if(/Capto/i.test(n))return;var c=cls(n.trim());c.h=e.outerHTML;items.push(c)});if(it.length>=24&&pg<15){pg++;return nx()}return ALL=items})}return loading=nx()}
function match(x,s,skip){return (skip==='f'||!s.f||x.f===s.f)&&(skip==='z'||!s.z||x.z===s.z)&&(skip==='t'||!s.t||x.t===s.t)}
function render(rv){var c=rv?' rv':'';
 var h='<div class="st op"><span class="sl"><i>1</i>Bağlantı tipi <b>seç</b></span>'+FAM.map(function(x){return '<a class="b'+(S.f===x[0]?' on':'')+'" data-f="'+x[0]+'" href="/'+x[2]+'">'+x[1]+'</a>'}).join('')+'<a class="b" href="/capto">Capto</a></div>';
 if(S.f){var fr=famRow(S.f);
  h+='<div class="st'+c+'"><span class="sl"><i>2</i>Bağlantı ölçüsü <b>seç</b></span>'+fr[3].map(function(z){var on=S.z===z;var av=!ALL||ALL.some(function(x){return x.f===S.f&&x.z===z&&(!S.t||x.t===S.t)});return '<a class="b fm'+(on?' on':'')+(!on&&!av?' off':'')+'" data-z="'+z+'" href="/'+SZS[S.f+z]+'">'+fr[1]+z+'</a>'}).join('')+'</div>';
  h+='<div class="st top'+c+'"><span class="sl"><i>3</i>Bağlama tipi <b>seç</b></span><span class="cw">'+TIP.map(function(x){var on=S.t===x[0];var av=!ALL||ALL.some(function(y){return y.t===x[0]&&y.f===S.f&&(!S.z||y.z===S.z)});return '<a class="b'+(on?' on':'')+(!on&&!av?' off':'')+'" data-t="'+x[0]+'">'+x[1]+'</a>'}).join('')+'</span></div>';
 }
 el.innerHTML=h;
}
function go(push,rv){var my=++seq,u=url(S);render(rv);box.classList.add('kld');
 load().then(function(all){if(my!==seq)return;var l=all.filter(function(x){return match(x,S)});
  box.querySelectorAll('.ItemOrj').forEach(function(x){x.remove()});var em=document.querySelector('.kselEmpty');if(em)em.remove();
  box.insertAdjacentHTML('afterbegin',l.map(function(x){return x.h}).join(''));[].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
  if(!l.length)box.insertAdjacentHTML('beforebegin','<div class="kselEmpty">Seçiminize uygun tutucu bulunamadı — bir seçimi kaldırmayı deneyin.</div>');
  var h1=document.querySelector('.categoryName h1'),t=ttl();if(h1)h1.textContent=t;document.title=t+' | takimburada.com';
  box.classList.remove('kld');render(false);if(push)history.pushState({ks:1},'',u);
 }).catch(function(){location.href=u});
}
function init(){
 var cn=document.querySelector('.categoryName');box=document.querySelector('.ProductList');if(!cn||!box||document.querySelector('.ksel'))return;
 if(!document.getElementById('tselcss'))document.head.insertAdjacentHTML('beforeend','<style id="tselcss">.ksel.tsel .sl{width:184px}.ksel .st.top{align-items:flex-start}.ksel .st.top .sl{line-height:36px}.ksel .cw{display:flex;flex-wrap:wrap;gap:8px;flex:1 1 0;min-width:0}@media (max-width:767px){.ksel .cw{flex-wrap:nowrap;flex:none}}</style>');
 document.body.classList.add('kselOn');var h0=cn.querySelector('h1');if(h0)h0.textContent=ttl();el=document.createElement('div');el.className='ksel tsel';cn.parentNode.insertBefore(el,cn.nextSibling);
 [].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
 new MutationObserver(function(ms){if(!box.getAttribute('data-kso'))return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.classList&&n.classList.contains('ItemOrj')&&!n.getAttribute('data-ks'))n.remove()})})}).observe(box,{childList:true});
 render(false);
 if(/[?&]tip=/.test(location.search)){box.setAttribute('data-kso','1');go(false)}else{load().then(function(){render(false)})}
 el.addEventListener('click',function(e){var b=e.target.closest('a.b');if(!b||!b.dataset.f&&!b.dataset.z&&!b.dataset.t)return;e.preventDefault();if(b.classList.contains('off'))return;
  box.setAttribute('data-kso','1');var was=S.f;
  if(b.dataset.f){S.f=S.f===b.dataset.f?null:b.dataset.f;S.z=0;if(!S.f)S.t=null}
  else if(b.dataset.z){S.z=S.z===+b.dataset.z?0:+b.dataset.z}
  else if(b.dataset.t){S.t=S.t===b.dataset.t?null:b.dataset.t}
  go(true,!!(S.f&&!was));
 });
 window.addEventListener('popstate',function(){S=parse();box.setAttribute('data-kso','1');go(false)});
}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
setTimeout(init,800);
})();
;
(function(){
/* CAPTO SECICI v6 — Mill-Turn (/capto): 1 Capto boyutu seç > 2 Ürün grubu seç > 3 Tip seç; sayfa yenilemeden. Veri: alt kategori listeleri (kılavuz: /kilavuz-tutucular, ada göre) */
var SZ={6:'capto-c6',8:'capto-c8'};
var G={
 tornalama:{ad:'Tornalama',subs:{6:[['dis-r','Dış çap sağ','capto-c6-dis-cap-tornalama'],['dis-l','Dış çap sol','capto-c6-dis-cap-tornalama'],['ic-r','İç çap sağ','capto-c6-ic-cap-tornalama'],['ic-l','İç çap sol','capto-c6-ic-cap-tornalama'],['adp','Kare saplı adaptör','capto-c6-kare-sapli-kater-adaptoru']],8:[['dis-r','Dış çap sağ','capto-c8-dis-cap-tornalama'],['dis-l','Dış çap sol','capto-c8-dis-cap-tornalama'],['ic-r','İç çap sağ',null],['ic-l','İç çap sol',null],['adp','Kare saplı adaptör','capto-c8-kare-sapli-kater-adaptoru']]}},
 tutucu:{ad:'Tutucular',subs:{6:[['pens','ER Pens','capto-c6-pens-er'],['weldon','Weldon','capto-c6-weldon'],['hidrolik','Hidrolik','capto-c6-hidrolik'],['shrink','Shrink','capto-c6-shrink'],['malafa','Malafa','capto-c6-alin-kamali-malafa'],['kilavuz','Kılavuz','K']],8:[['pens','ER Pens','capto-c8-pens-er'],['weldon','Weldon','capto-c8-weldon'],['hidrolik','Hidrolik',null],['shrink','Shrink',null],['malafa','Malafa','capto-c8-alin-kamali-malafa'],['kilavuz','Kılavuz','K']]}},
 antivib:{ad:'Antivibrasyon',subs:{6:[['bara','Tornalama barası','antivibrasyon-tornalama-capto-c6'],['frz','Frezeleme malafası','antivibrasyon-frezeleme-capto-c6'],['bas','Değiştirilebilir başlık','antivibrasyon-degistirilebilir-basliklar']],8:[['bara','Tornalama barası','antivibrasyon-tornalama-capto-c8'],['frz','Frezeleme malafası','antivibrasyon-frezeleme-capto-c8'],['bas','Değiştirilebilir başlık',null]]}}
};
var GK=['tornalama','tutucu','antivib'];
function parse(){var p=location.pathname.replace(/^\/|\/$/g,'').toLowerCase(),q=location.search,z=0,g=null,t=null;
 if(p==='capto-c6'||p==='capto-c6-tornalama')z=6;if(p==='capto-c8'||p==='capto-c8-tornalama')z=8;if(/tornalama$/.test(p)&&z)g='tornalama';
 GK.forEach(function(k){[6,8].forEach(function(s){G[k].subs[s].forEach(function(x){if(x[2]&&x[2]===p){z=z||s;g=k;t=x[0]}})})});
 if(/dis-cap-tornalama$|ic-cap-tornalama$/.test(p)){var el=(q.match(/[?&]el=([rl])/)||[])[1];t=(/^capto-c\d-dis/.test(p)?'dis':'ic')+(el?'-'+el:'')}
 var u=(q.match(/[?&]uc=([A-Z]{4})/)||[])[1]||null;
 if(p==='antivibrasyon-degistirilebilir-basliklar'){z=6;g='antivib';t='bas'}
 var m;if(m=q.match(/[?&]c=(\d)/))z=+m[1];if(m=q.match(/[?&]g=([a-z]+)/))g=m[1];if(m=q.match(/[?&]t=([a-z]+)/))t=m[1];
 return {p:p,z:z,g:g,t:t,u:u}}
var S=parse();
if(S.p!=='capto'&&!S.z)return;
function sub(s){if(!s.z||!s.g||!s.t)return null;var r=null;G[s.g].subs[s.z].forEach(function(x){if(x[0]===s.t)r=x});if(!r&&(s.t==='dis'||s.t==='ic'))G[s.g].subs[s.z].forEach(function(x){if(!r&&x[0].indexOf(s.t+'-')===0)r=[s.t,s.t==='dis'?'Dış çap':'İç çap',x[2]]});return r}
function url(s){var x=sub(s);if(x&&x[2]&&x[2]!=='K'){var qs=[];var hm=(s.t||'').match(/-(r|l)$/);if(hm)qs.push('el='+hm[1]);if(s.u)qs.push('uc='+s.u);return '/'+x[2]+(qs.length?'?'+qs.join('&'):'')}if(s.z&&s.g==='tornalama'&&!s.t)return '/capto-c'+s.z+'-tornalama';if(s.z&&!s.g)return '/'+SZ[s.z];var a=[];if(s.z)a.push('c='+s.z);if(s.g)a.push('g='+s.g);if(s.t)a.push('t='+s.t);return '/capto'+(a.length?'?'+a.join('&'):'')}
function ttl(){var a=S.z?'Capto C'+S.z:'Capto';var x=sub(S);if(x)return a+' '+x[1]+(S.u?' · '+S.u:'');if(S.g)return a+' '+G[S.g].ad;return S.z?a+' Ürünleri':'Mill-Turn Takımları'}
var box,el,seq=0,cache={},avl=null;
var Q=[],run=0;function qf(url){return new Promise(function(res,rej){Q.push([url,res,rej]);pump()})}function pump(){while(run<3&&Q.length){var j=Q.shift();run++;fetch(j[0]).then(function(r){return r.text()}).then(function(j){return function(t){run--;pump();j[1](t)}}(j),function(j){return function(e){run--;pump();j[2](e)}}(j))}}
function fetchList(u){if(cache[u])return cache[u];var sk='ksc:'+u;try{var sv=JSON.parse(sessionStorage.getItem(sk)||'null');if(sv&&Date.now()-sv.t<1800000)return cache[u]=Promise.resolve(sv.i)}catch(e){}var np=u==='capto'?5:1,ps=[];for(var pg=1;pg<=np;pg++)ps.push(qf('/'+u+'?sayfa='+pg));return cache[u]=Promise.all(ps).then(function(ts){var seen={},items=[];ts.forEach(function(t){var d=new DOMParser().parseFromString(t,'text/html');[].forEach.call(d.querySelectorAll('.ProductList .ItemOrj'),function(e){var n=((e.querySelector('.productName')||{}).textContent||'').trim();if(seen[n])return;seen[n]=1;items.push({h:e.outerHTML,n:n})})});try{sessionStorage.setItem(sk,JSON.stringify({t:Date.now(),i:items}))}catch(e){}return items})}
var RX={dis:/Dış Çap/i,ic:/İç Çap/i,'dis-r':/^(?=.*Dış Çap)(?!.* Sol ).*/i,'dis-l':/^(?=.*Dış Çap)(?!.* Sağ ).*/i,'ic-r':/^(?=.*İç Çap)(?!.* Sol ).*/i,'ic-l':/^(?=.*İç Çap)(?!.* Sağ ).*/i,adp:/Adaptör/i,pens:/Pens ER|ER Pens/i,weldon:/Weldon/i,hidrolik:/Hidrolik/i,shrink:/Shrink/i,malafa:/Malafa/i,kilavuz:/Kılavuz/i};
function ins(n){var m=n.match(/Capto C\d ([DPSCM])([A-Z])[A-Z]([NCB])[RLN]\b/);if(!m)return null;var sh=m[2],cl=m[3];var M={N:{C:'CNMG',D:'DNMG',T:'TNMG',S:'SNMG',W:'WNMG',V:'VNMG',R:'RNMG'},C:{C:'CCMT',D:'DCMT',R:'RCMT',T:'TCMT',V:'VCMT'},B:{V:'VBMT',T:'TBMT'}};return (M[cl]||{})[sh]||null}
var UC=[['CNMG','C'],['DNMG','D'],['TNMG','T'],['SNMG','S'],['WNMG','W'],['VNMG','V'],['RNMG','R'],['CCMT','C'],['DCMT','D'],['VBMT','V'],['RCMT','R']];
function rh(s){return '<polygon transform="rotate(35 12 12)" points="2,12 12,'+(12-s)+' 22,12 12,'+(12+s)+'"/><circle class="h" cx="12" cy="12" r="2.1"/>'}
var SHP={C:rh(8.4),D:rh(5.2),V:rh(3.2),W:'<path d="M12 3Q18.5 9 21.5 19Q12 21.5 2.5 19Q5.5 9 12 3Z"/><circle class="h" cx="12" cy="13.6" r="2.3"/>',T:'<polygon points="12,3 22,20 2,20"/><circle class="h" cx="12" cy="14.4" r="2.1"/>',S:'<rect x="4" y="4" width="16" height="16"/><circle class="h" cx="12" cy="12" r="2.4"/>',R:'<circle cx="12" cy="12" r="9"/>'};
var insAv=null;
function subList(z,x){var R=RX[x[0]];if(R)return fetchList('capto').then(function(l){return l.filter(function(y){return y.n.indexOf('Capto C'+z)>=0&&R.test(y.n)})});if(!x[2])return Promise.resolve([]);return fetchList(x[2])}
function listFor(s){var zs=s.z?[s.z]:[6,8],gs=s.g?[s.g]:GK,ps=[];zs.forEach(function(z){gs.forEach(function(g){(s.t==='dis'||s.t==='ic'?[[s.t,'',null]]:G[g].subs[z]).forEach(function(x){if(!s.t||x[0]===s.t)ps.push(subList(z,x))})})});return Promise.all(ps).then(function(r){var seen={},out=[];r.forEach(function(l){l.forEach(function(y){if(!seen[y.n]){seen[y.n]=1;out.push(y)}})});return out})}
function calcAvail(){if(!S.z)return Promise.resolve(avl=null);var ps=[],a={};GK.forEach(function(g){G[g].subs[S.z].forEach(function(x){ps.push(subList(S.z,x).then(function(l){if(l.length){a[g]=1;a[g+':'+x[0]]=1}}))})});return Promise.all(ps).then(function(){avl=a})}
function render(rv){var c=rv?' rv':'';
 var h='<div class="st op"><span class="sl"><i>1</i>Capto boyutu <b>seç</b></span>'+[6,8].map(function(z){return '<a class="b'+(S.z===z?' on':'')+'" data-z="'+z+'" href="/'+SZ[z]+'">Capto C'+z+'</a>'}).join('')+'<span class="b soon">HSK-T <small>YAKINDA</small></span><span class="b soon">B-Ekseni <small>YAKINDA</small></span></div>';
 if(S.z){
  h+='<div class="st'+c+'"><span class="sl"><i>2</i>Ürün grubu <b>seç</b></span>'+GK.map(function(g){var on=S.g===g;return '<a class="b'+(on?' on':'')+(avl&&!on&&!avl[g]?' off':'')+'" data-g="'+g+'">'+G[g].ad+'</a>'}).join('')+'</div>';
  if(S.g)h+='<div class="st top'+c+'"><span class="sl"><i>3</i>Tip <b>seç</b></span><span class="cw">'+G[S.g].subs[S.z].map(function(x){var on=S.t===x[0];return '<a class="b wa'+(on?' on':'')+(avl&&!on&&!avl[S.g+':'+x[0]]?' off':'')+'" data-t="'+x[0]+'">'+x[1]+'</a>'}).join('')+'</span></div>';
  if(S.g==='tornalama'&&S.t&&S.t!=='adp')h+='<div class="st top'+c+'"><span class="sl"><i>4</i>Uç tipi <b>seç</b></span><span class="cw">'+UC.filter(function(x){return !insAv||insAv[x[0]]||S.u===x[0]}).map(function(x){var on=S.u===x[0];return '<a class="b fm'+(on?' on':'')+'" data-u="'+x[0]+'"><svg viewBox="0 0 24 24">'+SHP[x[1]]+'</svg>'+x[0]+'</a>'}).join('')+'</span></div>';
 }
 el.innerHTML=h;
}
function go(push,rv){var my=++seq,u=url(S);render(rv);box.classList.add('kld');
 Promise.all([listFor(S),calcAvail()]).then(function(r){if(my!==seq)return;var l=r[0];insAv={};l.forEach(function(y){var k=ins(y.n);if(k)insAv[k]=1});if(S.u)l=l.filter(function(y){return ins(y.n)===S.u});
  box.querySelectorAll('.ItemOrj').forEach(function(x){x.remove()});var em=document.querySelector('.kselEmpty');if(em)em.remove();
  box.insertAdjacentHTML('afterbegin',l.map(function(x){return x.h}).join(''));[].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
  if(!l.length)box.insertAdjacentHTML('beforebegin','<div class="kselEmpty">Seçiminize uygun ürün bulunamadı — bir seçimi kaldırmayı deneyin.</div>');
  var h1=document.querySelector('.categoryName h1'),t=ttl();if(h1)h1.textContent=t;document.title=t+' | takimburada.com';
  box.classList.remove('kld');render(false);if(push)history.pushState({ks:1},'',u);
 }).catch(function(){location.href=u});
}
function init(){
 var cn=document.querySelector('.categoryName');box=document.querySelector('.ProductList');if(!cn||!box||document.querySelector('.ksel'))return;
 if(!document.getElementById('cselcss'))document.head.insertAdjacentHTML('beforeend','<style id="cselcss">.ksel .cw{display:flex;flex-wrap:wrap;gap:8px;flex:1 1 0;min-width:0}@media (max-width:767px){.ksel .cw{flex-wrap:nowrap;flex:none}}.ksel .b.wa{width:auto;min-width:140px;padding:0 14px}</style>');
 document.body.classList.add('kselOn');var h0=cn.querySelector('h1');if(h0)h0.textContent=ttl();el=document.createElement('div');el.className='ksel';cn.parentNode.insertBefore(el,cn.nextSibling);
 [].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
 new MutationObserver(function(ms){if(!box.getAttribute('data-kso'))return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.classList&&n.classList.contains('ItemOrj')&&!n.getAttribute('data-ks'))n.remove()})})}).observe(box,{childList:true});
 render(false);
 if(/[?&](c|g|t|el|uc)=/.test(location.search)){box.setAttribute('data-kso','1');go(false)}else{calcAvail().then(function(){render(false)})}
 setTimeout(function(){listFor({z:0,g:null,t:null})},1200);
 el.addEventListener('click',function(e){var b=e.target.closest('a.b');if(!b||!b.dataset.z&&!b.dataset.g&&!b.dataset.t&&!b.dataset.u)return;e.preventDefault();if(b.classList.contains('off'))return;
  box.setAttribute('data-kso','1');var was=S.z;
  if(b.dataset.z){var z=+b.dataset.z;S.z=S.z===z?0:z;S.u=null;if(!S.z){S.g=null;S.t=null}else if(S.g&&S.t&&!sub(S))S.t=null}
  else if(b.dataset.g){S.g=S.g===b.dataset.g?null:b.dataset.g;S.t=null;S.u=null}
  else if(b.dataset.t){S.t=S.t===b.dataset.t?null:b.dataset.t;S.u=null}
  else if(b.dataset.u){S.u=S.u===b.dataset.u?null:b.dataset.u}
  go(true,!!(S.z&&!was));
 });
 window.addEventListener('popstate',function(){S=parse();box.setAttribute('data-kso','1');go(false)});
}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
setTimeout(init,800);
})();
;
(function(){
/* TUTUCU AKSESUAR SECICI v2 — Tutucu > Tutucu Aksesuarları: 1 Aksesuar seç > 2 Tip seç; sayfa yenilemeden. Kural: yedek parça/aksesuar ana ürünün altında */
var G=[
 ['pens','Pensler',[['era','ER Pens A','pens',/^ER Pens A Sınıfı/i],['eraa','ER Pens AA','pens',/^ER Pens AA/i],['ersa','Sızdırmaz A','pens',/Sızdırmaz Pens A Sınıfı/i],['ersaa','Sızdırmaz AA','pens',/Sızdırmaz Pens AA/i],['erg','ER-G Kılavuz','pens',/ER-G/i],['gsk','GSK','pens',/GSK/i],['c','C Tipi','pens',/C Tipi/i],['hid','Hidrolik pens','pens',/Hidrolik Pens(?! Seti)/i],['set','Hidrolik pens seti','pens',/Seti/i]]],
 ['somun','Somun ve anahtar',[['somun','Pens somunu','pens-somunu',/Somun/i],['anahtar','Pens anahtarı','pens-anahtari',/ER Pens Anahtar/i],['hska','Soğutma borusu anahtarı','pens-anahtari',/Soğutma Borusu Anahtar/i]]],
 ['civata','Çekme cıvatası',[['bt30','BT30','cekme-civatasi',/BT30/i],['bt40','BT40','cekme-civatasi',/BT40/i],['bt50','BT50','cekme-civatasi',/BT50/i]]],
 ['boru','Soğutma borusu',[['boru','HSK soğutma borusu','hsk-sogutma-borusu',/Soğutma Borusu(?! Anahtar)/i]]],
 ['uzatma','Uzatma',[['uzatma','Shrink uzatma','shrink-fit-uzatma',/Shrink/i]]]
];
var BASE='tutucu-aksesuarlari';
var PG={'tutucu-aksesuarlari':[null,null],'pens':['pens',null],'pens-somunu':['somun','somun'],'pens-anahtari':['somun',null],'cekme-civatasi':['civata',null],'hsk-sogutma-borusu':['boru',null],'shrink-fit-uzatma':['uzatma',null]};
var GT={pens:'Pensler',somun:'Pens Somunu ve Anahtarı',civata:'Çekme Cıvataları',boru:'HSK Soğutma Borusu',uzatma:'Shrink Uzatma'};
function grp(k){var r=null;G.forEach(function(x){if(x[0]===k)r=x});return r}
function parse(){var p=location.pathname.replace(/^\/|\/$/g,'').toLowerCase(),q=location.search,m,o={p:p,g:null,t:null};if(PG[p]){o.g=PG[p][0];o.t=PG[p][1]}if(m=q.match(/[?&]g=([a-z]+)/))o.g=m[1];if(m=q.match(/[?&]t=([a-z0-9]+)/))o.t=m[1];if(o.g&&!grp(o.g))o.g=null;return o}
var S=parse();
if(!PG[S.p])return;
function tsub(s){if(!s.g||!s.t)return null;var r=null;grp(s.g)[2].forEach(function(x){if(x[0]===s.t)r=x});return r}
var GU={pens:'pens',civata:'cekme-civatasi',boru:'hsk-sogutma-borusu',uzatma:'shrink-fit-uzatma'};
function url(s){if(!s.g)return '/'+BASE;var one=grp(s.g)[2].length<2;if(GU[s.g])return '/'+GU[s.g]+(s.t&&!one?'?t='+s.t:'');return '/'+BASE+'?g='+s.g+(s.t?'&t='+s.t:'')}
function ttl(){if(!S.g)return 'Tutucu Aksesuarları';var x=tsub(S);if(x&&grp(S.g)[2].length>1)return (S.g==='civata'?x[1]+' Çekme Cıvatası':x[1].replace(/(^|\s)(\S)/g,function(m,a,b){return a+b.toLocaleUpperCase('tr')}));return GT[S.g]}
var box,el,seq=0,cache={},avl={};
function fetchList(u){if(cache[u])return cache[u];var sk='ksc:'+u;try{var sv=JSON.parse(sessionStorage.getItem(sk)||'null');if(sv&&Date.now()-sv.t<1800000)return cache[u]=Promise.resolve(sv.i)}catch(e){}return cache[u]=fetch('/'+u+'?sayfa=1').then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html'),items=[],seen={};[].forEach.call(d.querySelectorAll('.ProductList .ItemOrj'),function(e){var n=((e.querySelector('.productName')||{}).textContent||'').trim();if(seen[n])return;seen[n]=1;items.push({h:e.outerHTML,n:n})});try{sessionStorage.setItem(sk,JSON.stringify({t:Date.now(),i:items}))}catch(e){}return items})}
function typeList(x){return fetchList(x[2]).then(function(l){return l.filter(function(y){return x[3].test(y.n)})})}
function listFor(s){var ts=[];G.forEach(function(g){if(!s.g||s.g===g[0])g[2].forEach(function(x){if(!s.t||s.t===x[0])ts.push(x)})});return Promise.all(ts.map(typeList)).then(function(r){var seen={},out=[];r.forEach(function(l){l.forEach(function(y){if(!seen[y.n]){seen[y.n]=1;out.push(y)}})});return out})}
function calcAvail(){var ps=[];G.forEach(function(g){g[2].forEach(function(x){ps.push(typeList(x).then(function(l){avl[g[0]+':'+x[0]]=l.length>0}))})});return Promise.all(ps)}
function render(rv){var c=rv?' rv':'';
 var h='<div class="st op"><span class="sl"><i>1</i>Aksesuar <b>seç</b></span>'+G.map(function(x){return '<a class="b'+(S.g===x[0]?' on':'')+'" data-g="'+x[0]+'" href="'+url({g:x[0]})+'">'+x[1]+'</a>'}).join('')+'</div>';
 if(S.g&&grp(S.g)[2].length>1)h+='<div class="st top'+c+'"><span class="sl"><i>2</i>Tip <b>seç</b></span><span class="cw">'+grp(S.g)[2].map(function(x){var on=S.t===x[0],k=S.g+':'+x[0];return '<a class="b wa'+(on?' on':'')+(!on&&avl[k]===false?' off':'')+'" data-t="'+x[0]+'">'+x[1]+'</a>'}).join('')+'</span></div>';
 el.innerHTML=h;
}
function go(push,rv){var my=++seq,u=url(S);render(rv);box.classList.add('kld');
 listFor(S).then(function(l){if(my!==seq)return;
  box.querySelectorAll('.ItemOrj').forEach(function(x){x.remove()});var em=document.querySelector('.kselEmpty');if(em)em.remove();
  box.insertAdjacentHTML('afterbegin',l.map(function(x){return x.h}).join(''));[].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
  if(!l.length)box.insertAdjacentHTML('beforebegin','<div class="kselEmpty">Seçiminize uygun ürün bulunamadı — bir seçimi kaldırmayı deneyin.</div>');
  var h1=document.querySelector('.categoryName h1'),t=ttl();if(h1)h1.textContent=t;document.title=t+' | takimburada.com';
  box.classList.remove('kld');render(false);if(push)history.pushState({ks:1},'',u);
 }).catch(function(){location.href=u});
}
function init(){
 var cn=document.querySelector('.categoryName');box=document.querySelector('.ProductList');if(!box||document.querySelector('.ksel'))return;
 if(!cn){var pm=document.getElementById('ProductListMainContainer')||box;pm.insertAdjacentHTML('beforebegin','<div class="categoryName kselTitle"><h1></h1></div>');cn=document.querySelector('.categoryName');document.head.insertAdjacentHTML('beforeend','<style>.kselTitle{padding:28px 36px 6px}.kselTitle h1{font:700 30px/1.2 Manrope,sans-serif;color:#0F1B2D;margin:0;text-align:left!important}@media (max-width:767px){.kselTitle{padding:20px 16px 4px}.kselTitle h1{font-size:24px}}body.kselOn .ProductListContent>[class*=bulunama],body.kselOn .emptyList{display:none!important}</style>')}
 if(!document.getElementById('aselcss'))document.head.insertAdjacentHTML('beforeend','<style id="aselcss">.ksel .cw{display:flex;flex-wrap:wrap;gap:8px;flex:1 1 0;min-width:0}@media (max-width:767px){.ksel .cw{flex-wrap:nowrap;flex:none}}.ksel .b.wa{width:auto;min-width:140px;padding:0 14px}</style>');
 document.body.classList.add('kselOn');var h0=cn.querySelector('h1');if(h0)h0.textContent=ttl();el=document.createElement('div');el.className='ksel';cn.parentNode.insertBefore(el,cn.nextSibling);
 [].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
 new MutationObserver(function(ms){if(!box.getAttribute('data-kso'))return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.classList&&n.classList.contains('ItemOrj')&&!n.getAttribute('data-ks'))n.remove()})})}).observe(box,{childList:true});
 render(false);
 box.setAttribute('data-kso','1');go(false);
 calcAvail().then(function(){render(false)});
 el.addEventListener('click',function(e){var b=e.target.closest('a.b');if(!b||!b.dataset.g&&!b.dataset.t)return;e.preventDefault();if(b.classList.contains('off'))return;
  var was=S.g;
  if(b.dataset.g){S.g=S.g===b.dataset.g?null:b.dataset.g;S.t=null}
  else if(b.dataset.t){S.t=S.t===b.dataset.t?null:b.dataset.t}
  go(true,!!(S.g&&!was));
 });
 window.addEventListener('popstate',function(){S=parse();go(false)});
}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
setTimeout(init,800);
})();
;
(function(){
/* ANTIVIB SECICI v2 — Antivibrasyon Takımları ana sayfaları: 1 Ürün grubu seç > 2 Bağlantı seç (başlıkta: 2 Uç tipi seç); sayfa yenilemeden. Yaprak sayfalar (…-capto-c6 vb.) CAPTO SECICI'de */
var G=[['bara','Tornalama barası',{6:'antivibrasyon-tornalama-capto-c6',8:'antivibrasyon-tornalama-capto-c8'}],['bas','Değiştirilebilir başlık',{0:'antivibrasyon-degistirilebilir-basliklar'}],['frz','Frezeleme malafası',{6:'antivibrasyon-frezeleme-capto-c6',8:'antivibrasyon-frezeleme-capto-c8'}]];
var BASE='antivibrasyon-takimlari';
function rh(s){return '<polygon transform="rotate(35 12 12)" points="2,12 12,'+(12-s)+' 22,12 12,'+(12+s)+'"/><circle class="h" cx="12" cy="12" r="2.1"/>'}
var SHP={C:rh(8.4),D:rh(5.2),V:rh(3.2),W:'<path d="M12 3Q18.5 9 21.5 19Q12 21.5 2.5 19Q5.5 9 12 3Z"/><circle class="h" cx="12" cy="13.6" r="2.3"/>',T:'<polygon points="12,3 22,20 2,20"/><circle class="h" cx="12" cy="14.4" r="2.1"/>',S:'<rect x="4" y="4" width="16" height="16"/><circle class="h" cx="12" cy="12" r="2.4"/>',R:'<circle cx="12" cy="12" r="9"/>'};
var UC=['CNMG','DNMG','TNMG','SNMG','WNMG','VNMG','CCMT','DCMT','TCMT','VBMT','VCMT'];
function ins(n){var m=n.match(/^[A-Z]([CDSTVWR])[A-Z]([NCB])/);if(!m)return '';return m[1]+({N:'NMG',C:'CMT',B:'BMT'})[m[2]]}
var PG={'antivibrasyon-takimlari':null,'antivibrasyon-tornalama':'bara','antivibrasyon-frezeleme':'frz'};
function grp(k){var r=null;G.forEach(function(x){if(x[0]===k)r=x});return r}
function parse(){var p=location.pathname.replace(/^\/|\/$/g,'').toLowerCase(),q=location.search,m,o={p:p,g:null,c:0,u:null};if(p in PG)o.g=PG[p];if(m=q.match(/[?&]g=([a-z]+)/))o.g=m[1];if(m=q.match(/[?&]c=(\d)/))o.c=+m[1];if(m=q.match(/[?&]u=([A-Z]{4})/))o.u=m[1];if(o.g&&!grp(o.g))o.g=null;return o}
var S=parse();
if(!(S.p in PG))return;
function url(s){var a=[];if(s.g)a.push('g='+s.g);if(s.c&&s.g!=='bas')a.push('c='+s.c);if(s.u&&s.g==='bas')a.push('u='+s.u);return '/'+BASE+(a.length?'?'+a.join('&'):'')}
var GT={bara:'Antivibrasyon Tornalama Baraları',bas:'Değiştirilebilir Antivibrasyon Başlıkları',frz:'Antivibrasyon Frezeleme Malafaları'};
function ttl(){if(!S.g)return 'Antivibrasyon Takımları';if(S.g==='bas')return GT.bas+(S.u?' · '+S.u:'');return (S.c&&S.g!=='bas'?'Capto C'+S.c+' ':'')+GT[S.g]}
var box,el,seq=0,cache={},avl={},insAv=null;
function fetchList(u){if(cache[u])return cache[u];var sk='ksc:'+u;try{var sv=JSON.parse(sessionStorage.getItem(sk)||'null');if(sv&&Date.now()-sv.t<1800000)return cache[u]=Promise.resolve(sv.i)}catch(e){}return cache[u]=fetch('/'+u+'?sayfa=1').then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html'),items=[],seen={};[].forEach.call(d.querySelectorAll('.ProductList .ItemOrj'),function(e){var n=((e.querySelector('.productName')||{}).textContent||'').trim();if(seen[n])return;seen[n]=1;items.push({h:e.outerHTML,n:n})});try{sessionStorage.setItem(sk,JSON.stringify({t:Date.now(),i:items}))}catch(e){}return items})}
function slugs(s){var out=[];G.forEach(function(g){if(s.g&&s.g!==g[0])return;Object.keys(g[2]).forEach(function(c){if(!s.c||+c===0||+c===s.c)out.push(g[2][c])})});return out}
function listFor(s){return Promise.all(slugs(s).map(fetchList)).then(function(r){var seen={},out=[];r.forEach(function(l){l.forEach(function(y){if(!seen[y.n]){seen[y.n]=1;out.push(y)}})});if(s.g==='bas'&&s.u)out=out.filter(function(y){return ins(y.n)===s.u});return out})}
function calcAvail(){if(S.g==='bas')return fetchList(G[1][2][0]).then(function(l){insAv={};l.forEach(function(y){var k=ins(y.n);if(k)insAv[k]=1})});var ps=[];[6,8].forEach(function(c){ps.push(listFor({g:S.g,c:c}).then(function(l){avl[c]=l.length>0}))});return Promise.all(ps)}
function render(rv){var c=rv?' rv':'';
 var h='<div class="st op"><span class="sl"><i>1</i>Ürün grubu <b>seç</b></span>'+G.map(function(x){return '<a class="b'+(S.g===x[0]?' on':'')+'" data-g="'+x[0]+'" href="'+url({g:x[0],c:S.c})+'">'+x[1]+'</a>'}).join('')+'</div>';
 if(S.g==='bas')h+='<div class="st top'+c+'"><span class="sl"><i>2</i>Uç tipi <b>seç</b></span><span class="cw">'+UC.filter(function(u){return !insAv||insAv[u]||S.u===u}).map(function(u){var on=S.u===u;return '<a class="b fm'+(on?' on':'')+'" data-u="'+u+'"><svg viewBox="0 0 24 24">'+SHP[u[0]]+'</svg>'+u+'</a>'}).join('')+'</span></div>';
 else h+='<div class="st'+c+'"><span class="sl"><i>2</i>Bağlantı <b>seç</b></span>'+[6,8].map(function(z){var on=S.c===z;return '<a class="b'+(on?' on':'')+(!on&&avl[z]===false?' off':'')+'" data-c="'+z+'">Capto C'+z+'</a>'}).join('')+'<span class="b soon">HSK-A <small>YAKINDA</small></span><span class="b soon">BT / SK <small>YAKINDA</small></span></div>';
 el.innerHTML=h;
}
function go(push,rv){var my=++seq,u=url(S);render(rv);box.classList.add('kld');
 Promise.all([listFor(S),calcAvail()]).then(function(r){if(my!==seq)return;var l=r[0];
  box.querySelectorAll('.ItemOrj').forEach(function(x){x.remove()});var em=document.querySelector('.kselEmpty');if(em)em.remove();
  box.insertAdjacentHTML('afterbegin',l.map(function(x){return x.h}).join(''));[].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
  if(!l.length)box.insertAdjacentHTML('beforebegin','<div class="kselEmpty">Seçiminize uygun ürün bulunamadı — bir seçimi kaldırmayı deneyin.</div>');
  var h1=document.querySelector('.categoryName h1'),t=ttl();if(h1)h1.textContent=t;document.title=t+' | takimburada.com';
  box.classList.remove('kld');render(false);if(push)history.pushState({ks:1},'',u);
 }).catch(function(){location.href=u});
}
function init(){
 var cn=document.querySelector('.categoryName');box=document.querySelector('.ProductList');if(!box||document.querySelector('.ksel'))return;
 if(!cn){var pm=document.getElementById('ProductListMainContainer')||box;pm.insertAdjacentHTML('beforebegin','<div class="categoryName kselTitle"><h1></h1></div>');cn=document.querySelector('.categoryName');document.head.insertAdjacentHTML('beforeend','<style>.kselTitle{padding:28px 36px 6px}.kselTitle h1{font:700 30px/1.2 Manrope,sans-serif;color:#0F1B2D;margin:0;text-align:left!important}@media (max-width:767px){.kselTitle{padding:20px 16px 4px}.kselTitle h1{font-size:24px}}</style>')}
 document.body.classList.add('kselOn');var h0=cn.querySelector('h1');if(h0)h0.textContent=ttl();el=document.createElement('div');el.className='ksel';cn.parentNode.insertBefore(el,cn.nextSibling);
 [].forEach.call(box.querySelectorAll('.ItemOrj'),function(x){x.setAttribute('data-ks','1')});
 new MutationObserver(function(ms){if(!box.getAttribute('data-kso'))return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.classList&&n.classList.contains('ItemOrj')&&!n.getAttribute('data-ks'))n.remove()})})}).observe(box,{childList:true});
 render(false);
 box.setAttribute('data-kso','1');go(false);
 el.addEventListener('click',function(e){var b=e.target.closest('a.b');if(!b||!b.dataset.g&&!b.dataset.c&&!b.dataset.u)return;e.preventDefault();if(b.classList.contains('off'))return;
  var was=S.g;
  if(b.dataset.g){S.g=S.g===b.dataset.g?null:b.dataset.g;S.u=null;avl={};insAv=null}
  else if(b.dataset.u){S.u=S.u===b.dataset.u?null:b.dataset.u}
  else if(b.dataset.c){var z=+b.dataset.c;S.c=S.c===z?0:z}
  go(true,!!(S.g&&!was));
 });
 window.addEventListener('popstate',function(){S=parse();avl={};insAv=null;go(false)});
}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
setTimeout(init,800);
})();
;
(function(){var s=document.createElement("style");s.textContent="/* KOLAY SECIM v2 - /kolay-secim: urun grubu secilince grubun kendi filtre sayfasi ayni sayfada (cerceve icinde) acilir, sayfa yenilenmez; filtre numaralari tum seciclerde gizli */\n.ksel .sl i{display:none!important}\n.kky{padding:26px 36px 0;font-family:Inter,sans-serif}\n.kky .lb{font:600 12px/1 Manrope,Inter,sans-serif;letter-spacing:3px;color:#5B7BB0;margin-bottom:8px}\n.kky .sub{font:600 17px/1.45 Inter,sans-serif;color:#14284B;margin:0;text-align:left}\n.ksel.kkyRow{padding-top:26px!important;padding-bottom:2px!important}\n.ksel.kkyRow .st{margin-bottom:0!important;padding-bottom:0!important}\n.ksel.kkyRow .st{align-items:flex-start!important}\n.ksel.kkyRow .sl{width:auto!important;min-width:0!important;flex:none!important;margin-right:14px!important;min-height:38px;display:flex!important;align-items:center;gap:4px}\n.ksel.kkyRow .cw{display:flex;flex-wrap:wrap;gap:8px;flex:1}\nbody.kksLand #ProductListMainContainer,body.kksLand .categoryName,body.kksLand .ksel:not(.kkyRow),body.kksLand .kselEmpty{display:none!important}\n.kkyFr{position:relative;min-height:60px}body.kksLand .kkyFr{min-height:max(320px,calc(100vh - 420px))}\n.kkyFr iframe{display:block;width:100%;border:0;height:0;overflow:hidden;transition:opacity .2s}\n.kkyFr.ld iframe{opacity:0}\n.kkyFr .ldg{display:none;position:absolute;left:36px;top:18px;font:600 14px Inter,sans-serif;color:#5B7BB0}\n.kkyFr.ld .ldg{display:block}\n@media (max-width:767px){.kky{padding:20px 16px 0}.kky .sub{font-size:15px}.kkyFr .ldg{left:16px}}\n";(document.head||document.documentElement).appendChild(s)})();
;
(function(){var s=document.createElement("style");s.textContent="/* KOLAY SECIM v2b - tum filtre etiketlerinde secim alanini gosteren ince ok; kolay secim satiri alttaki filtrelerle ayni hizada ve kesintisiz */.ksel .st{align-items:flex-start!important}.ksel .sl{display:flex!important;align-items:center;gap:4px;min-height:36px}.ksel .sl::after{content:\"\";flex:none;width:18px;height:10px;margin-left:auto;margin-right:26px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='10' viewBox='0 0 18 10'%3E%3Cpath d='M1 5h15M12 1.5l4 3.5-4 3.5' fill='none' stroke='%237C8AA0' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") no-repeat center/18px 10px}.ksel .gl{min-height:36px;display:inline-flex!important;align-items:center}.ksel.kkyRow .st .sl{width:184px!important;min-width:184px!important;margin-right:0!important;flex:0 0 auto!important}.ksel.kkyRow{border-bottom:0!important;margin-bottom:0!important;padding-bottom:0!important}.ksel.kkyRow .st{margin-bottom:10px!important}@media (max-width:767px){.ksel .sl::after{display:none}.ksel .st .sl,.ksel.kkyRow .st .sl{width:auto!important;min-width:0!important;flex:none!important;margin-right:10px!important}.ksel.kkyRow .cw{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}.ksel.kkyRow .cw::-webkit-scrollbar{display:none}.ksel.kkyRow .cw .b{flex:none}}";(document.head||document.documentElement).appendChild(s)})();
;
(function(){
/* KOLAY SECIM v2 */
var GR=[['ku','Kesici Uçlar','/kesici-uclar'],['tt','Torna Takımları','/takimlar'],['ft','Freze Takımları',''],['dt','Delik İşleme',''],['tut','Takım Tutucular','/tutucu'],['mt','Mill-Turn Takımları','/capto'],['ak','Aksesuarlar',''],['oe','Ölçü Ekipmanları','']];
var p=location.pathname.replace(/\/+$/,'').toLowerCase();if(p!=='/kolay-secim')return;
var CSSIN='#divTicimaxCopyrightContent,.mobilTicimaxLogo,header,#header,.header,.headerContainer,#divHeader,.TopMenu,.kmx,#kmx,footer,#footer,.footer,.whatsapp,[class*=whatsapp],[class*=Whatsapp],.breadcrumb,#breadcrumb,.mobilBottomMenu,.bottomMenu,#ticimaxCookie,.cookie{display:none!important}body{padding-top:0!important;margin-top:0!important;background:#fff!important;overflow:hidden!important}#mainHolder,.mainContent{padding-top:0!important;margin-top:0!important}.categoryName{display:none!important}.ksel:not(.kkyRow){padding-top:2px!important}';
var fr,ifr,cur=null;
function fit(){try{var d=ifr.contentDocument;if(!d||!d.body)return;var h=Math.max(d.body.scrollHeight,d.documentElement.scrollHeight);if(h&&Math.abs(h-ifr.offsetHeight)>2)ifr.style.height=h+'px'}catch(e){}}
function prep(){try{var w=ifr.contentWindow,d=ifr.contentDocument;if(!d||!d.head||d.getElementById('kkyIn'))return;var s=d.createElement('style');s.id='kkyIn';s.textContent=CSSIN;d.head.appendChild(s);
 d.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(!h||h.charAt(0)==='#'||/^javascript:/i.test(h))return;if(a.closest('.ksel'))return;e.preventDefault();e.stopPropagation();window.location.href=a.href},true);
 if(w.ResizeObserver){new w.ResizeObserver(fit).observe(d.body)}}catch(e){}}
function open(u){fr.classList.add('ld');ifr.src=u;var n=0;(function t(){prep();if(++n<60&&!(ifr.contentDocument&&ifr.contentDocument.readyState==='complete'&&ifr.contentDocument.getElementById('kkyIn')))setTimeout(t,50)})()}
function build(){if(document.querySelector('.kky'))return true;var anc=document.querySelector('.categoryName')||document.getElementById('ProductListMainContainer');if(!anc)return false;
 document.body.classList.add('kksLand');document.title='Kolay Seçim | takimburada.com';
 var hd=document.createElement('div');hd.className='kky';hd.innerHTML='<div class="lb">KOLAY SEÇİM</div><p class="sub">Ürün grubunu seçin, size uygun filtreler açılacak.</p>';
 var row=document.createElement('div');row.className='ksel kkyRow';row.innerHTML='<div class="st"><span class="sl">Ürün grubu <b>seç</b></span><span class="cw">'+GR.map(function(g){return g[2]?'<a class="b" data-g="'+g[0]+'" href="'+g[2]+'">'+g[1]+'</a>':'<span class="b soon">'+g[1]+' <small>YAKINDA</small></span>'}).join('')+'</span></div>';
 fr=document.createElement('div');fr.className='kkyFr';fr.innerHTML='<div class="ldg">Seçenekler yükleniyor…</div><iframe title="Kolay seçim" loading="eager"></iframe>';ifr=fr.querySelector('iframe');
 anc.parentNode.insertBefore(hd,anc);anc.parentNode.insertBefore(row,anc);anc.parentNode.insertBefore(fr,anc);
 ifr.addEventListener('load',function(){prep();fr.classList.remove('ld');fit();setTimeout(fit,400);setTimeout(fit,1200);setTimeout(fit,2500)});
 setInterval(fit,1000);
 row.addEventListener('click',function(e){var a=e.target.closest('a[data-g]');if(!a)return;e.preventDefault();if(cur===a.dataset.g)return;cur=a.dataset.g;[].forEach.call(row.querySelectorAll('a.b'),function(x){x.classList.toggle('on',x===a)});open(a.getAttribute('href'));try{history.replaceState(null,'','/kolay-secim?g='+cur)}catch(er){}});
 var m=location.search.match(/[?&]g=([a-z]+)/);if(m){var a0=row.querySelector('a[data-g="'+m[1]+'"]');if(a0)a0.click()}
 return true}
var n=0;(function t(){if(build())return;if(++n>40)return;setTimeout(t,150)})();
})();
;
(function(){var s=document.createElement("style");s.textContent="/* KART DUZEN v2 (2026-10-12) */.productItem.kc:not(#k1) .productName:not(#k0) a{min-height:0!important;height:auto!important;max-height:none!important}.productItem.kc:not(#k1) .kc-spec{margin-top:5px!important}.productItem.kc:not(#k1) .kc-var{margin-top:3px!important}.productItem.kc:not(#k1) .kc-row{margin-top:auto!important;padding-top:12px!important}.productItem.kc:not(#k1) .kc-10{display:block;margin-bottom:2px}.productItem.kc:not(#k1) .kc-now .kc-amt{font-size:22px!important;line-height:1.05!important}.productItem.kc:not(#k1) .kc-now .kc-kr{font-size:14px!important}.productItem.kc:not(#k1) .kc-now .kc-tl{font-size:14px!important}";(document.head||document.documentElement).appendChild(s)})();
;
(function(){var s=document.createElement("style");s.textContent="/* KSEL hizalama (2026-10-30): alt satira kayan secenekler basligin sagindan baslasin */\n@media (min-width:768px){.ksel:not(.kkyRow) .st{padding-left:192px}.ksel:not(.kkyRow) .st .sl{width:184px!important;margin-left:-192px}.ksel:not(.kkyRow) .st{margin-bottom:8px;row-gap:8px}.ksel .sl{font-size:12px!important;letter-spacing:.5px!important;color:#4A5568!important}}\n";(document.head||document.documentElement).appendChild(s)})();
;
/* KMAP EK (2026-11-12): Capto 37 + HSK-T 86 kart varyasyon ozeti — ana KMAP Tum Sayfalar boyut sinirinda */
(function(){var s="349:1:DN__1506__;350:1:DN__1506__;351:1:DN__1506__;354:1:DN__1506__;355:1:DN__1506__;356:1:DN__1506__;363:3:SN__1204__|SN__1506__|SN__1906__;364:3:SN__1204__|SN__1506__|SN__1906__;365:3:SN__1204__|SN__1506__|SN__1906__;366:3:SN__1204__|SN__1506__|SN__1906__;367:3:SN__1204__|SN__1506__|SN__1906__;368:1:SN__1906__;369:1:SN__1906__;378:1:VN__1604__;379:1:VN__1604__;392:1:CN__1204__;393:1:CN__1204__;400:1:DN__1506__;401:1:DN__1506__;402:1:DN__1506__;403:1:DN__1506__;406:1:DN__1506__;407:1:;410:1:DN__1506__;411:1:DN__1506__;422:2:SN__1506__|SN__1906__;423:2:SN__1506__|SN__1906__;424:2:SN__1506__|SN__1906__;431:1:VB__1604__;432:1:VB__1604__;433:1:VB__1604__;434:1:VB__1604__;435:1:VB__1604__;436:1:VB__1604__;443:1:RC__10T3M0;444:1:DN__1506__;445:1:DN__1506__;1015:2:CC__09T3__|CC__1204__;1016:2:CC__09T3__|CC__1204__;1017:1:CN__1906__;1018:1:CN__1906__;1019:1:DN__1506__;1020:1:DN__1506__;1021:1:RC__1606M0;1022:1:RC__1606M0;1023:1:CN__1204__ - 25 mm;1024:1:CN__1204__ - 25 mm;1025:3:CN__1204__ - 100 mm|CN__1204__ - 125 mm|CN__1606__ - 100 mm;1026:3:CN__1204__|CN__1606__|CN__1906__;1027:3:CN__1204__|CN__1606__|CN__1906__;1028:1:DN__1506__;1029:1:DN__1506__;1030:1:DN__1506__;1031:2:DN__1104__|DN__1506__;1032:2:DN__1506__ - 130 mm|DN__1506__ - 140 mm;1033:1:DN__1506__;1034:1:DN__1506__ - 40 mm;1035:1:DN__1506__ - 40 mm;1036:1:RN__1204__;1037:1:RN__1204__;1038:3:SN__1204__|SN__1506__|SN__1906__;1039:3:SN__1204__|SN__1506__|SN__1906__;1040:3:SN__1204__|SN__1506__|SN__1906__;1041:3:SN__1204__|SN__1506__|SN__1906__;1042:3:SN__1204__|SN__1506__|SN__1906__;1043:3:SN__1204__|SN__1506__|SN__1906__;1044:3:SN__1204__|SN__1506__|SN__1906__;1045:2:TN__1604__|TN__2204__;1046:2:TN__1604__|TN__2204__;1047:1:VN__1604__;1048:1:VN__1604__;1049:1:VN__1604__;1050:2:WN__0604__|WN__0804__;1051:2:WN__0604__|WN__0804__;1052:2:CN__1204__ - 25 mm|CN__1204__ - 32 mm;1053:4:CN__1204__ - 175 mm|CN__1204__ - 75 mm|CN__1606__ - 75 mm;1054:2:CN__1204__ - 25 mm|CN__1204__ - 32 mm;1055:4:CN__1204__ - 175 mm|CN__1204__ - 75 mm|CN__1606__ - 75 mm;1056:1:DN__1506__;1057:1:DN__1506__;1058:1:DN__1506__;1059:1:DN__1506__;1060:1:SN__1204__;1061:1:SN__1204__ - 32 mm;1062:1:SN__1204__;1063:1:DC__11T3__;1064:1:DC__11T3__;1065:4:RC__10T3M0|RC__1204M0|RC__1606M0;1066:4:RC__10T3M0|RC__1204M0|RC__1606M0;1067:1:VB__1604__;1068:1:VB__1604__;1069:1:VB__1604__;1070:1:VB__1604__;1071:1:VB__1604__;1072:1:VB__1604__;1073:1:VB__1604__;1074:2:40 mm - VB__1604__|50 mm - VB__1604__;1075:2:40 mm - VB__1604__|50 mm - VB__1604__;1076:1:VB__1604__;1077:5:SR25 · L66|SR32 · L76|SR40 · L90;1078:7:SR16 · L55|SR20 · L62|SR25 · L66;1079:7:SR16 · L66|SR20 · L77|SR25 · L92;1080:3:SR70 · 45° · L110|SR70 · 45° · L60|SR70 · 5° · L110;1081:1:SR70 · 45° · L60;1082:1:SR70 · L80;1083:1:SR70 · L80;1084:1:SR70 · L53;1085:1:SR70 · L53;1086:1:SR70 · L110;1087:1:SR70 · L110;1088:1:SR70 · L60;1089:1:SR70 · L60;1090:2:SR32 · L110|SR40 · L110;1091:3:SR25 · L46|SR32 · L47|SR40 · L70;1092:3:SR25 · L46|SR32 · L47|SR40 · L70;1093:1:SR40 · L88;1094:1:SR40 · L88;1095:2:SR32 · L57|SR40 · L55;1096:2:SR32 · L57|SR40 · L55;1097:3:SR25 · L44|SR32 · L48|SR40 · L52;1098:3:SR25 · L44|SR32 · L48|SR40 · L52;1099:2:SR32 · L100|SR40 · L100;1100:2:SR32 · L100|SR40 · L100";var EK={};s.split(";").forEach(function(x){var p=x.split(":");EK[p[0]]=[+p[1],+p[1],1,p[2]]});function m(v){if(v)for(var k in EK)if(!(k in v))v[k]=EK[k]}var cur=window.KMAP;m(cur);try{Object.defineProperty(window,"KMAP",{configurable:true,get:function(){return cur},set:function(v){cur=v;m(v)}})}catch(e){}})();

