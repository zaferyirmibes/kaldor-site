/* KALDOR kart2.js (kart düzeni devamı, seri rozeti, Koyincut kart, çoklu malzeme, ekip sepeti yaması, footer aksesuar) – Tüm Sayfalar script alanından taşındı */

/* KALDOR kart */
(function(){
var AD={P:'Çelik',M:'Paslanmaz',K:'Döküm',N:'Alüminyum',S:'Süper alaşım',H:'Sertleştirilmiş çelik'};
var RK={P:'#1E9BD7',M:'#F2D500',K:'#E3262B',N:'#2DB34A',S:'#F28C1E',H:'#9AA3AD'};
var css='.kc-t1{white-space:nowrap!important;overflow:hidden!important;text-overflow:clip!important;min-height:0!important;height:auto!important;display:block!important}'+
'.kc-ana{display:flex;align-items:center;font:600 14.5px/19.6px Inter,sans-serif;color:#0E1A2B;margin-top:1px}'+
'.kc-ana{white-space:nowrap;overflow:hidden}.kc-ana i{font-style:normal;font-weight:500;font-size:13px;color:#5B6675;margin-left:6px}'+
'.kc-ch{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:17px;height:17px;border-radius:3px;font:700 10.5px/1 Inter,sans-serif;margin-right:6px;flex:none}'+
'.kc-ay i{font-style:normal;color:#CBD5E1;margin:0 6px}.kc-ay span{margin-left:4px}.kc-ay{display:flex;align-items:center;min-height:18px;font:600 12.5px/18px Inter,sans-serif;color:#475569;margin-top:12px!important;white-space:nowrap;overflow:hidden}'+
'.kc-ay .kc-ch{width:15px;height:15px;font-size:9.5px;margin:0 4px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function ch(h,d){return '<span class="kc-ch" style="'+(d?'background:'+RK[h]+';color:#111':'border:1.5px solid '+RK[h]+';color:'+(h=='M'?'#9A8C00':RK[h]))+'">'+h+'</span>'}
function kisalt(a){var w=a.textContent.trim().split(/\s+/);while(a.scrollWidth>a.clientWidth&&w.length>2){w.pop();a.textContent=w.join(' ')}}
var TR={'Çelik':'P','Paslanmaz':'M','Döküm':'K','Alüminyum':'N','Süper Alaşım':'S'};
var RX=/^(.*?)\s+((?:Çelik|Paslanmaz|Döküm|Alüminyum|Süper Alaşım)(?:\s*\/\s*(?:Çelik|Paslanmaz|Döküm|Alüminyum|Süper Alaşım))*)\s*(?:[–-]\s*(.+))?$/;
function isle(){
 document.querySelectorAll('.productItem').forEach(function(p){
  var sp=p.querySelector('.kc-spec');if(!sp||sp.getAttribute('data-km'))return;
  var nm=p.querySelector('.productName'),ta=nm&&nm.querySelector('a');if(!ta)return;
  var hs,ek,yeniAd=null,t=sp.textContent.trim();
  var m=t.match(/^ISO\s+([PMKNSH](?:\/[PMKNSH])*)(?:\s*·\s*(.*))?$/);
  if(m){hs=m[1].split('/');ek=m[2]||'';}
  else{var ad=(ta.getAttribute('title')||ta.textContent).trim(),n=ad.match(RX);if(!n)return;
   hs=n[2].split(/\s*\/\s*/).map(function(x){return TR[x]});ek=t;yeniAd=n[1]+(n[3]?' – '+n[3]:'');}
  var a=hs[0],dig=hs.slice(1);
  nm.style.setProperty('min-height','0','important');
  ta.classList.add('kc-t1');['min-height','height','max-height'].forEach(function(k){ta.style.setProperty(k,k=='max-height'?'none':(k=='height'?'auto':'0'),'important')});ta.style.setProperty('white-space','nowrap','important');ta.style.setProperty('overflow','hidden','important');ta.style.setProperty('display','block','important');
  if(yeniAd){ta.setAttribute('data-kad',yeniAd);ta.textContent=yeniAd;}
  var ana=document.createElement('div');ana.className='kc-ana';
  ana.innerHTML=ch(a,1)+AD[a]+(ek?'<i>· '+ek+'</i>':'');
  nm.parentNode.insertBefore(ana,nm.nextSibling);
  sp.className+=' kc-ay';
  sp.innerHTML=dig.length?'Ayrıca:'+dig.map(function(h){return ch(h,0)+AD[h]}).join(' '):'&nbsp;';var oz=((sp.closest('.productItem')||document).querySelector('.productOnYazi')||{}).textContent||'',kq=oz.match(/Kalite\s+(\S+)/),tq=oz.match(/(\S+) talaş kırıcı/);if(kq||tq)sp.innerHTML=(kq?kq[1]+'<span>kalite</span>':'')+(kq&&tq?'<i>·</i>':'')+(tq?tq[1]+'<span>talaş kırıcı</span>':'');
  sp.setAttribute('data-km','1');
  kisalt(ta);
 });
}
isle();new MutationObserver(isle).observe(document.body,{childList:true,subtree:true});
window.addEventListener('resize',function(){document.querySelectorAll('.kc-t1').forEach(function(a){a.textContent=a.getAttribute('data-kad')||a.getAttribute('title')||a.textContent;kisalt(a)})});
})();

;
(function(){var s=document.createElement("style");s.textContent="html body header img.header-logo:not(#k0):not(#k1):not(#k2),html body header img.header_logo:not(#k0):not(#k1):not(#k2){content:url(https://static.ticimax.cloud/75802/uploads/editoruploads/takimburada-logo-v3.png)!important}@media (max-width:991px){html body header img.header-logo:not(#k0):not(#k1):not(#k2),html body header img.header_logo:not(#k0):not(#k1):not(#k2){content:url(https://static.ticimax.cloud/75802/uploads/editoruploads/takimburada-logo-v3-tel.png)!important}}html body img[src*=\"4ebc057e-cc6f\"]:not(#k0):not(#k1):not(#k2),html body img[data-src*=\"4ebc057e-cc6f\"]:not(#k0):not(#k1):not(#k2){content:url(https://static.ticimax.cloud/75802/uploads/editoruploads/takimburada-logo-v3.png)!important}";(document.head||document.documentElement).appendChild(s)})();
;
/* KART AD v1 */
(function(){
function kad(){[].forEach.call(document.querySelectorAll('.productItem.kc'),function(p){var a=p.querySelector('.productName a');if(!a)return;var src=a.getAttribute('data-kad')||a.getAttribute('title')||a.textContent;var s=src.replace(/\s+Ucu\s+((Çelik|Paslanmaz|Döküm|Alüminyum|Süper Alaşım)(\s*\/\s*)?)+$/,'').replace(/\s+Torna Ucu\b/,'').replace(/\bFreze Ucu\b/,'Freze').replace(/\bKesme Ucu\b/,'Kesme').replace(/\bKanal Ucu\b/,'Kanal').replace(/\bGenel İşleme\b/,'Genel').replace(/\s+–\s+Kayar Otomat$/,'').replace(/\s{2}/g,' ').replace(/\s*\/.*$/,'').trim();if(a.getAttribute('data-ks2')===s&&a.textContent===s)return;a.setAttribute('data-ks2',s);a.textContent=s;
 var an=p.querySelector('.kc-ana');if(an){var lw=s.toLocaleLowerCase('tr'),cut=false;var ii=an.querySelector('i'),hasI=!!ii&&ii.textContent.replace(/[·\s]/g,'').length>0;[].forEach.call(an.childNodes,function(n){if(n.nodeType===3&&hasI){var w=n.textContent.trim();if(w&&lw.indexOf(w.toLocaleLowerCase('tr'))>=0){n.textContent='';cut=true}}});var i=an.querySelector('i');if(cut&&i)i.textContent=i.textContent.replace(/^\s*·\s*/,' ')}})}
var n=0,iv=setInterval(function(){kad();if(++n>30)clearInterval(iv)},400);
new MutationObserver(function(){clearTimeout(window.__kadT);window.__kadT=setTimeout(kad,120)}).observe(document.documentElement,{childList:true,subtree:true});
})();
;
/* EKIP SEPETI YAMA v1 */
(function(){
function fill(cb){if(!window.ticimaxApi||!ticimaxApi.cart||!ticimaxApi.cart.getCached)return cb&&cb();ticimaxApi.cart.getCached({},function(r){try{if(r&&r.cart){window.cart=window.cart||{};var g=window.cart.get;if(!g||!g.model){window.cart.get={model:{cart:r.cart},__ky:1}}else{g.model.cart=r.cart}}}catch(e){}cb&&cb()},function(){cb&&cb()})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.tbDrawer .tbBtn');if(!b||b.__ok)return;e.preventDefault();e.stopImmediatePropagation();fill(function(){b.__ok=1;b.click();setTimeout(function(){b.__ok=0},500)})},true);
function go(){setTimeout(fill,1200)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
;
/* KART BASLIK v1 */
(function(){var MW={P:'Çelik',M:'Paslanmaz',K:'Döküm',N:'Alüminyum',S:'Süper Alaşım',H:'Sertleştirilmiş'};var st=document.createElement('style');st.textContent='.kbd::before{content:attr(data-l);display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:3px;font:700 11px Inter,sans-serif;margin:0 6px 0 0;vertical-align:1px;background:var(--b);color:var(--c)}.productItem.kbh .kc-ana{display:none!important}';(document.head||document.documentElement).appendChild(st);function go(){[].forEach.call(document.querySelectorAll('.productItem.kc'),function(p){var a=p.querySelector('.productName a'),an=p.querySelector('.kc-ana');if(!a||!an||a.querySelector('.kbd'))return;var ch=an.querySelector('.kc-ch');if(!ch)return;var s=a.textContent.trim(),m=/^(\S+)\s+(.*)$/.exec(s);if(!m)return;var L=ch.textContent.trim(),w=MW[L]||'',r=m[2];if(w&&r.indexOf(w)<0){r=w+' '+r;a.setAttribute('data-kad',m[1]+' '+r);a.setAttribute('data-ks2',m[1]+' '+r)}var sp=document.createElement('span');sp.className='kbd';sp.setAttribute('data-l',L);sp.style.setProperty('--b',ch.style.backgroundColor||ch.style.background);sp.style.setProperty('--c',ch.style.color);a.textContent='';a.appendChild(document.createTextNode(m[1]+' '));a.appendChild(sp);a.appendChild(document.createTextNode(r));var it=an.querySelector('i'),u=it&&it.textContent.trim();if(!(u&&!/talaş/i.test(u)))p.classList.add('kbh');else{[].slice.call(an.childNodes).forEach(function(x){if(x!==it)x.remove()});it.textContent=u.replace(/^[·\s]+/,'');it.style.fontStyle='normal';it.style.margin='0'}})}var T;function q(){clearTimeout(T);T=setTimeout(go,150)}function init(){go();new MutationObserver(q).observe(document.body,{childList:true,subtree:true})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
;
/* FOOTER AKSESUAR */(function(){function f(){var a=document.querySelectorAll('a[href="/aksesuarlar"][aria-current="menu-widget"]');for(var i=0;i<a.length;i++){a[i].setAttribute('href','/tutucu-aksesuarlari');a[i].setAttribute('title','Tutucu Aksesuarları')}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()})();
;
(function(){var s=document.createElement("style");s.textContent=" .kseri{display:inline-flex;align-items:center;align-self:flex-start;width:max-content;min-width:52px;justify-content:center;box-sizing:border-box;height:20px;padding:0 8px;border-radius:4px;font:700 10.5px/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;margin:0 0 6px}.kseri.core{background:#E8F1FB;color:#1F5FA8;border:1px solid #B9D3EF}.kseri.pro{background:#2B2F36;color:#fff;border:1px solid #2B2F36}";(document.head||document.documentElement).appendChild(s)})();
;
/* SERI ROZETI */(function(){
var RX=/\s+(CORE|PRO)\s*$/i;function strip(s){return (s||'').replace(RX,'')}
function run(){document.querySelectorAll('.productItem[data-kc]:not([data-seri])').forEach(function(p){
 var pn=p.querySelector('.productName'),a=pn&&pn.querySelector('a');if(!a)return;
 var m=RX.exec(a.getAttribute('title')||a.textContent);p.setAttribute('data-seri',m?m[1].toUpperCase():'-');if(!m)return;
 a.setAttribute('title',strip(a.getAttribute('title')));a.textContent=strip(a.textContent);
 var im=p.querySelector('img');if(im)im.alt=strip(im.alt);
 var b=document.createElement('div');b.className='kseri '+m[1].toLowerCase();b.textContent=m[1].toUpperCase();
 pn.parentNode.insertBefore(b,pn)})}
if(document.readyState!='loading')run();else document.addEventListener('DOMContentLoaded',run);
new MutationObserver(function(){clearTimeout(window.__kst);window.__kst=setTimeout(run,60)}).observe(document.documentElement,{childList:true,subtree:true});
})();
;
/* KALDOR kart – Koyincu */(function(){document.head.insertAdjacentHTML('beforeend','<style>.kc-pr:has(.kc-ask) s,.kc-row:has(.kc-ask) .kc-btn i{display:none!important}.kc-row:has(.kc-ask) .kc-btn{background:#162B4D!important}</style>');var Q={KXM15S:[['M','S'],'Çelik'],KHS10M:[['M'],'Çelik · Titanyum · Sert · Döküm'],KPM30N:[['P'],'Paslanmaz'],KUC:[['P','M','S'],'Döküm · Sert çelik']},AD={M:'Paslanmaz',S:'Titanyum',P:'Çelik'},RK={P:'#1E73BE;color:#fff',M:'#F2D500;color:#0E1A2B',S:'#F28C1E;color:#fff'},X=[885,829,821,887,886,884,883,878,877,876,875,874,869,868,867,866,865,864,863,862,857,856,855,854,853,852,851,846,845,844,843,840,839,838,837,836,835,834,828,827,826,823,822],
OP={GM:'Profil kanal',GR:'Kanal açma',G:'Kanal açma',TR:'Diş açma',T:'Diş açma',BR:'Arka tornalama',B:'Arka tornalama',BT:'Geniş arka tornalama',BF:'Arka tornalama BF',RR:'Radyüslü kanal',R:'Radyüslü kanal',CR:'Kesme',C:'Kesme',CF:'Kesme · düşük ilerleme',CM:'Kanal ve kesme',CH:'Kesme · yüksek ilerleme',TM:'Kanal ve tornalama'};
function op(c){var s=c.split('-')[1]||'';if(s==='GT')return /^KS/.test(c)?'Yan kanal':'Yan kanal ve arka torna';return OP[s]||''}
function vl(id){var K=window.KMAP||{},i=K[id]||K[X[id-1101]];return i&&i[0]>=2&&i[3]?'<b>'+(i[2]?i[1]+' ölçü':i[0]+' seçenek')+':</b> '+[...new Set(String(i[3]).split('|').map(function(s){return s.split(' · R')[0].replace(/,(\d)0\b/g,',$1')}))].join(' · ')+(i[1]>3?' …':''):''}
function ch(h){return '<span style="display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:3px;font:700 10.5px/1 Inter,sans-serif;background:'+RK[h]+';flex:none">'+h+'</span>'}
function fit(e,mn){var f=parseFloat(getComputedStyle(e).fontSize);while(e.scrollWidth>e.clientWidth+1&&f>mn){f-=.5;e.style.setProperty('font-size',f+'px','important')}}
function run(){var ps=document.querySelectorAll('.productItem');for(var i=0;i<ps.length;i++){var p=ps[i],nm=p.querySelector('.productName');if(!nm)continue;var a=nm.querySelector('a');if(!a)continue;var t=a.getAttribute('title')||'',id0=+nm.getAttribute('data-id'),q=id0>=720&&id0<=753?'KUC':id0==1138?'KPM30N':id0>=1101&&id0<=1143?'KHS10M':X.indexOf(id0)>=0?'KXM15S':'';if(!q)continue;var d=Q[q],sp=p.querySelector('.kc-spec');if(!sp)continue;var id=+nm.getAttribute('data-id'),an=p.querySelector('.kc-ana');if(an)an.parentNode.removeChild(an);var code=q=='KUC'?t.split(' Kayar')[0]:t.split(' ')[0];
if(!a.querySelector('.kk6')){a.innerHTML='<span class="kk-t kk6" style="font-weight:700;flex:none">'+code+'</span><span style="font-weight:600">'+(q=='KUC'?'Torna':op(code))+'</span>';'white-space:nowrap;overflow:hidden;display:flex;align-items:center;gap:7px;min-height:0;height:auto;max-height:none'.split(';').forEach(function(s){var q=s.split(':');a.style.setProperty(q[0],q[1],'important')});nm.style.setProperty('min-height','0','important');fit(a,12.5)}
var v=p.querySelector('.kc-var');if(v){if(!v.getAttribute('data-k8')){v.setAttribute('data-k8',1);v.innerHTML=vl(id)||v.innerHTML}if(!v.getAttribute('data-kk')){v.setAttribute('data-kk','1');v.style.cssText+=';display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'}}
if(sp.getAttribute('data-k6'))continue;sp.setAttribute('data-km','1');sp.setAttribute('data-kk','1');sp.setAttribute('data-k6','1');sp.className='kc-spec';sp.style.cssText='white-space:nowrap;overflow:hidden;font:500 12.5px/18px Inter,sans-serif;color:#8A94A3;margin-top:4px';var o=sp.cloneNode();o.className='kc-oth';o.innerHTML='Diğer: <span style="color:#334155">'+d[1]+'</span>';sp.after(o);sp.style.cssText+=';display:flex;align-items:center;gap:5px;color:#334155';sp.innerHTML=(q=='KUC'?'':'<b style="color:#0E1A2B">'+q+'</b>')+d[0].map(function(h){return ch(h)+(q=='KUC'&&h=='S'?'Süper alaşım · Titanyum':AD[h])}).join(' ');fit(sp,10.5)}}
function go(){try{run()}catch(e){}}go();var k=0,tm=setInterval(function(){go();if(++k>40)clearInterval(tm)},250);try{new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}})();
;
!function(){document.head.insertAdjacentHTML('beforeend','');var R=/^(\S+) (Sertleştirilmiş Çelik|Süper Alaşım|Paslanmaz|Çelik|Döküm|Alüminyum) ?(.*)$/,L={'Çelik':'P#1E9BD7','Paslanmaz':'M#F2D500','Döküm':'K#E3262B','Alüminyum':'N#2DB34A','Süper Alaşım':'S#F28C1E','Sertleştirilmiş Çelik':'H#9AA3AD'};setInterval(function(){[].forEach.call(document.querySelectorAll('.productItem[data-uc="1"]'),function(p){var a=p.querySelector('.productName a.kc-t1'),s=p.querySelector('.kc-spec');if(!a||!s)return;if(!p.m9){var m=(a.title||'').replace(/ (Torna |Freze )?Ucu$/,'').replace(/ Genel İşleme/,' Genel').replace(/\s*\/.*$/,'').match(R);if(!m)return;var b=document.createElement('a');b.href=a.href;b.textContent=m[1]+' '+m[3];b.style.cssText='height:auto!important;min-height:0!important';a.after(b);var l=L[m[2]],d=p.m9=document.createElement('div');d.className='kc-mat';d.style.cssText='display:flex;align-items:center;font:600 13.5px Inter;margin-top:6px;color:#334155';d.innerHTML='<span class="kc-ch" style="background:'+l.slice(1)+';color:'+(l[0]=='M'?'#0E1A2B':'#fff')+'">'+l[0]+'</span>'+m[2][0]+m[2].slice(1).toLocaleLowerCase('tr')}a.style.setProperty('display','none','important');var g=p.querySelector('.kc-dig');if(s.nextSibling!==p.m9)s.after(p.m9);if(g&&p.m9.nextSibling!==g)p.m9.after(g)})},500)}();
;
/* COKLU MALZEME v1 */(function(){var K={638:1,640:1,642:1,644:1,646:1},C={P:['#1E9BD7','#fff'],M:['#F2D500','#0E1A2B'],S:['#F28C1E','#fff']};function b(l){var s=document.createElement('span');s.className='kbd';s.setAttribute('data-l',l);s.style.setProperty('--b',C[l][0]);s.style.setProperty('--c',C[l][1]);return s}setInterval(function(){[].forEach.call(document.querySelectorAll('.productItem'),function(p){var a=p.querySelector('.productName a'),d=p.querySelector('[data-id]'),k=a&&a.querySelectorAll('.kbd').length;if(!d||!K[d.getAttribute('data-id')]||!k||k>2)return;var t=a.textContent.trim().split(/\s+/),c=t.shift();if(t[0]=='Çelik')t.shift();var r=t.join(' ');a.setAttribute('data-kad',c+' '+r);a.setAttribute('data-ks2',c+' '+r);a.textContent=c+' ';'PMS'.split('').forEach(function(l){a.appendChild(b(l))});a.appendChild(document.createTextNode(r));var y=p.querySelector('.kc-ay');if(y&&!/KD25S/.test(y.textContent))[].forEach.call(y.childNodes,function(n){if(n.nodeType==3)n.nodeValue=n.nodeValue.replace('KD30','KD30 · KD25S')})})},700)})();
