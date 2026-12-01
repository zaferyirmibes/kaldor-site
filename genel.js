/* KALDOR genel.js (arama, footer, sıfır fiyat) – Tüm Sayfalar script alanından taşındı */
/* ARAMA v2 */(function(){
var RO=[[/kesici/i,1],[/^tutucu/i,2],[/takımlar|takimlar/i,3],[/antivib/i,4],[/aksesuar/i,8],[/yedek|diğer/i,9]];
var FO=['bt','bbt','sk','hsk','capto'];
function rk(r){for(var i=0;i<RO.length;i++)if(RO[i][0].test(r))return RO[i][1];return 5}
function fk(t){var l=t.toLocaleLowerCase('tr');for(var i=0;i<FO.length;i++)if(new RegExp('^'+FO[i]+'[\\s\\-]?\\d|^'+FO[i]+'\\b').test(l))return i;return 9}
function fix(){[].forEach.call(document.querySelectorAll('.ticimax-search-sidebar .ticimax-sidebar-item ul'),function(ul){
 var lis=[].slice.call(ul.children).filter(function(li){return li.querySelector('a')});if(!lis.length)return;
 var it=lis.map(function(li){var a=li.querySelector('a');if(a.textContent!==a.__ks)a.__kf=a.textContent.trim();var s=a.__kf.split(/\s*\/\s*/);return {li:li,a:a,root:s.length>1?s[0]:'',rest:s.length>1?s.slice(1):s}});
 var g={};it.forEach(function(x){(g[x.root]=g[x.root]||[]).push(x)});
 Object.keys(g).forEach(function(k){var arr=g[k],n=arr.length,cnt={};arr.forEach(function(x){var u={};x.rest.forEach(function(p){if(!u[p]){u[p]=1;cnt[p]=(cnt[p]||0)+1}})});
  arr.forEach(function(x){var r=n<2?x.rest.slice():x.rest.filter(function(p){return cnt[p]<n});
   r=r.filter(function(p,j){var nx=r[j+1];return !(nx&&nx.toLocaleLowerCase('tr').indexOf(p.toLocaleLowerCase('tr'))>=0)});
   if(r.length>2)r=[r[0],r[r.length-1]];if(!r.length)r=[x.rest[x.rest.length-1]];
   x.sub=r.join(' · ');x.lab=(k?(/yedek/i.test(k)?'Yedek Parça':k)+' – ':'')+x.sub})});
 it.sort(function(a,b){return rk(a.root)-rk(b.root)||a.root.localeCompare(b.root,'tr')||fk(a.sub)-fk(b.sub)||a.sub.localeCompare(b.sub,'tr',{numeric:true})});
 var ord=it.map(function(x){return x.lab}).join('|');if(ul.__ko===ord&&it.every(function(x){return x.a.textContent===x.lab}))return;
 it.forEach(function(x){x.a.__ks=x.lab;if(x.a.textContent!==x.lab)x.a.textContent=x.lab;x.a.title=x.a.__kf;ul.appendChild(x.li)});ul.__ko=ord;
})}
var tm,mo=new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(fix,60)});
function ob(){var r=document.getElementById('divAramaAlani');if(r)mo.observe(r,{childList:true,subtree:true,characterData:true});else setTimeout(ob,500)}ob();
document.addEventListener('input',function(){[300,800,1500,2500].forEach(function(d){setTimeout(fix,d)})},true);
})();

;
(function(){var s=document.createElement("style");s.textContent="#customFooterContent>section[data-id=zrorqny]:not(#k0){margin-top:24px!important;padding-top:40px!important}#customFooterContent>section[data-id=tzcsx3l]:not(#k0){margin-top:40px!important}";(document.head||document.documentElement).appendChild(s)})();
;
/* FOOTER SOSYAL GIZLE */(function f(){if(document.readyState=='loading'){document.addEventListener('DOMContentLoaded',f);return}document.querySelectorAll('.footerMenuTitle').forEach(function(t){if(/Bizi Takip/.test(t.textContent)){var c=t.closest('.footerTempColumnDiv');if(c)c.style.display='none'}});document.querySelectorAll('a[href*="ticimax.com"] i.fab').forEach(function(i){var a=i.closest('a');var w=a.closest('.elementor-widget')||a;w.style.display='none'})})();
;
(function(){var s=document.createElement("style");s.textContent=".homepage .kcat a.soon .kc img{filter:none!important;box-shadow:0 0 0 1px rgba(20,44,76,.08),0 6px 16px -6px rgba(20,44,76,.35)!important}";(document.head||document.documentElement).appendChild(s)})();
;
(function(){var s=document.createElement("style");s.textContent="#kmx{--f:15.5px;--p:13px}#kmx .kx-top{font-weight:500;color:#142C4C}#kmx .kx-top.sn{color:#7A8594}#kmx .kx-ri{font-size:15px;padding:15px 14px 15px 18px}#kmx .kx-main{padding:24px 26px 18px}#kmx .kx-grid{gap:14px}#kmx .kx-card{padding:18px 20px 16px}#kmx .kx-card h5{font-size:16px;margin-bottom:6px}#kmx .kx-card>a,#kmx .kx-card .kx-s{font-size:15px;padding:5px 0}#kmx .kx-ft a{font-size:14px}#kmx .kx-bn b{font-size:16px}#kmx .kx-bn p{font-size:13.5px}#kmx .kx-btn{font-size:14px}@media (max-width:1499px){#kmx{--f:15px;--p:11px}}@media (max-width:1399px){#kmx{--f:14.5px;--p:9px}#kmx .kx-body{grid-template-columns:232px 1fr 210px}}@media (max-width:1279px){#kmx{--f:14px;--p:7px}}@media (min-width:1024px){#kmx .kx-bn{display:flex!important}}@media (min-width:1024px) and (max-width:1279px){#kmx .kx-body{grid-template-columns:214px 1fr 190px}#kmx .kx-grid:not(.c2){grid-template-columns:repeat(3,minmax(0,1fr))}#kmx .kx-card{padding:16px 16px 14px}#kmx .kx-main{padding:22px 20px 16px}}";(document.head||document.documentElement).appendChild(s)})();
;
(function(){var s=document.createElement("style");s.textContent=" .productItem.kc .kc-row{padding-top:18px!important}.productItem.kc .kc-pr s:empty{display:none!important}.productItem.kc .productDetail{padding-bottom:10px!important}.productItem.kc:not(#k0){margin-bottom:0!important}.ItemOrj:has(>.productItem.kc){padding-bottom:24px!important}.kq-badges{position:absolute;left:10px;bottom:8px;z-index:3;display:flex;flex-direction:column;align-items:flex-start;gap:3px;pointer-events:none}.kq-badges span{font:600 10.5px/1 Inter,sans-serif;letter-spacing:.1px;padding:4px 7px;border-radius:4px;white-space:nowrap}.kq-badges span:first-child{color:#2E2A78;background:#E9E7FA;border:1px solid #C3BEEC;padding:3px 7px}.kq-badges span+span{color:#14284B;background:rgba(238,242,248,.95);border:1px solid #D5DEEB;padding:3px 7px}.kq-inline{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.kq-inline span{font:600 12px/1 Inter,sans-serif;padding:6px 9px;border-radius:4px;color:#14284B;background:#EEF2F8;border:1px solid #D5DEEB}.kq-inline span:first-child{color:#fff;background:#14284B;border-color:#14284B}@media (max-width:767px){.kq-badges{left:6px;bottom:6px}.kq-badges span{font-size:9.5px;padding:3px 6px}}";(document.head||document.documentElement).appendChild(s)})();
;
(function(){
function parse(p){var t=(p.textContent||'').trim();if(t.charAt(0)!=='◆')return null;return t.slice(1).split('|').map(function(s){return s.trim()}).filter(Boolean).slice(0,2)}
function card(it){if(it.getAttribute('data-kq'))return;var ps=it.querySelectorAll('.productOnYazi p');var b=null;[].forEach.call(ps,function(p){var r=parse(p);if(r){b=r;p.style.display='none'}});it.setAttribute('data-kq','1');if(!b||!b.length)return;var img=it.querySelector('.productImage');if(!img)return;img.insertAdjacentHTML('beforeend','<div class="kq-badges">'+b.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>')}
function detail(){[].forEach.call(document.querySelectorAll('p'),function(p){if(p.getAttribute('data-kq')||p.closest('.productItem'))return;var r=parse(p);if(!r)return;p.setAttribute('data-kq','1');var d=document.createElement('div');d.className='kq-inline';d.innerHTML=r.map(function(x){return '<span>'+x+'</span>'}).join('');p.parentNode.replaceChild(d,p)})}
function run(){[].forEach.call(document.querySelectorAll('.productItem'),card);detail()}
run();new MutationObserver(function(){clearTimeout(window.__kqT);window.__kqT=setTimeout(run,120)}).observe(document.body,{childList:true,subtree:true});
})();
;
/* SIFIR FIYAT v1 */(function(){var st=document.createElement('style');st.textContent='body.kz-zero .kd-price,body.kz-zero .BasketBtn .Basketinp,body.kz-zero .BasketBtn .basketBtn,body.kz-zero .BasketBtn .buyfast{display:none!important}#kz-fiyat{display:none}body.kz-zero #kz-fiyat{display:flex;flex:1 1 auto;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 18px;border-radius:8px;background:#23467F;color:#fff!important;font:600 15px/1.2 Inter,sans-serif;text-decoration:none!important;white-space:nowrap}body.kz-zero #kz-fiyat:hover{background:#1B3866}';document.head.appendChild(st);
function num(s){s=(s||'').replace(/[^\d,\.]/g,'');if(!s)return NaN;return parseFloat(s.replace(/\./g,'').replace(',','.'))}
function zero(){var e=document.getElementById('divIndirimsizFiyat')||document.getElementById('pnlFiyatlar');if(!e)return false;var m=(e.textContent||'').match(/[\d\.]+,\d{2}/g);if(!m)return false;for(var i=0;i<m.length;i++){if(num(m[i])>0)return false}return true}
function chk(){var bb=document.querySelector('#divSatinAl .BasketBtn');if(!bb)return;var z=zero();document.body.classList.toggle('kz-zero',z);var w=document.getElementById('kz-fiyat');if(!w){w=document.createElement('a');w.id='kz-fiyat';w.target='_blank';w.rel='noopener';w.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg><span>Fiyat için iletişime geçin</span>';var fav=bb.querySelector('.UFavorilerimeEkle');bb.insertBefore(w,fav||null)}
if(z){var h=document.querySelector('h1');var sk=(document.body.textContent.match(/TT-[A-Z0-9-]+/)||[''])[0];var t='Merhaba, '+((h&&h.textContent.trim())||document.title)+(sk?' ('+sk+')':'')+' için fiyat almak istiyorum. '+location.href.split('?')[0];w.href='https://wa.me/905013335887?text='+encodeURIComponent(t)}}
if(document.readyState!=='loading')chk();else document.addEventListener('DOMContentLoaded',chk);setInterval(chk,800)})();

/* Uye Ol / Giris butonu ve hesap menusu renk duzeltmesi (2026-12-01) */
(function(){var s=document.createElement('style');s.id='kd-uyecss';s.textContent='.newUserLoginBtn:not(.registerTicipass),.acountDoneLoginBtn,#btnSave.newUserLoginBtn{background:#14284b!important;border-color:#14284b!important;color:#fff!important;opacity:1!important}.newUserLoginBtn:not(.registerTicipass):hover,.acountDoneLoginBtn:hover,#btnSave.newUserLoginBtn:hover{background:#1f3d70!important;color:#fff!important}.account-item .nav-dropdown .header-member-name{background:#14284b!important;color:#fff!important}.account-item .nav-dropdown ul li a:hover{background:#eef3f9!important;color:#14284b!important}';(document.head||document.documentElement).appendChild(s)})();
