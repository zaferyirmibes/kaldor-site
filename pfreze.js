/* KALDOR pfreze.js – parmak freze + karbür matkap liste kartı + kategori malzeme filtresi (07.12.2026) */
(function(){
  var MAT={celik:['P','Çelik',4],paslanmaz:['M','Paslanmaz',4],'sert-celik':['H','Sertleştirilmiş çelik',4],aluminyum:['N','Alüminyum',2],titanyum:['S','Titanyum',4]};
  var RK={P:'#1E9BD7',M:'#F2D500',H:'#9AA3AD',N:'#2DB34A',S:'#E07B1A'};
  var OLC={celik:17,paslanmaz:17,'sert-celik':17,aluminyum:18,titanyum:4};
  var RNG={titanyum:'Ø6 – Ø12 mm'};
  var FV={P:11,M:12,H:13,N:14,S:15};
  var css='.pf-hide{display:none!important}'+
    '.pf-l2{display:flex;align-items:center;font:600 14.5px/19.6px Inter,sans-serif;color:#0E1A2B;margin-top:2px;white-space:nowrap;overflow:hidden}'+
    '.pf-l2 b{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:3px;font:700 10.5px/1 Inter,sans-serif;margin-right:6px;color:#111}'+
    '.pf-l2 i{font-style:normal;font-weight:500;font-size:13px;color:#5B6675;margin-left:6px}'+
    '.pf-l3{font:600 12.5px/18px Inter,sans-serif;color:#3F6FA8;margin-top:10px;white-space:nowrap;overflow:hidden}'+
    '.pf-l3 span{color:#475569;font-weight:500}'+
    '#pf-filt{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:6px 0 18px}'+
    '#pf-filt .sl{font:600 12px Inter,sans-serif;color:#64748B;letter-spacing:.04em;margin-right:8px;text-transform:uppercase}'+
    '#pf-filt a{display:inline-flex;align-items:center;gap:6px;font:600 13px Inter,sans-serif;color:#14284b;background:#fff;border:1px solid #d6dde6;border-radius:4px;padding:7px 12px;text-decoration:none}'+
    '#pf-filt a.on{border-color:#14284b;box-shadow:inset 0 0 0 1px #14284b}'+
    '#pf-filt a b{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:3px;font:700 10px/1 Inter,sans-serif;color:#111}';
  function addCss(){if(document.getElementById('pf-css'))return;var s=document.createElement('style');s.id='pf-css';s.textContent=css;(document.head||document.documentElement).appendChild(s)}
  var KMO={'celik':[12,'Ø4 – Ø14'],'celik-ic':[6,'Ø6 – Ø10'],'aluminyum':[8,'Ø4 – Ø10'],'paslanmaz':[8,'Ø4 – Ø10'],'paslanmaz-ic':[4,'Ø6 – Ø8']};
  function info(h){var k=(h||'').match(/kaldor-(pro|pro-plus)-karbur-matkap-(celik|paslanmaz|aluminyum)(-ic-sogutmali)?(?:[?#/]|$)/);if(k)return {km:1,ser:k[1]==='pro-plus'?'PRO+':'PRO',k:k[2],ic:!!k[3],x:MAT[k[2]],o:KMO[k[2]+(k[3]?'-ic':'')]};var m=(h||'').match(/kaldor-(core|pro)-kati-karbur-parmak-freze-([a-z-]+?)(?:[?#/]|$)/);if(!m||!MAT[m[2]])return null;return {ser:m[1].toUpperCase(),k:m[2],x:MAT[m[2]]}}
  function kart(){
    document.querySelectorAll('.productItem').forEach(function(p){
      var a=p.querySelector('.productName a')||p.querySelector('a[href]');if(!a)return;
      var f=info(p.querySelector('a[href]').getAttribute('href'));if(!f)return;
      var t=f.km?'Karbür Matkap · '+(f.ic?'İç Soğutmalı':'Soğutmasız'):'Parmak Freze · '+(f.k==='aluminyum'?(f.ser==='CORE'?3:4):f.x[2])+' Ağız';
      a.setAttribute('data-kad',t);a.setAttribute('data-ks2',t);
      if(a.textContent!==t||a.children.length!==1){a.textContent=t;var k=document.createElement('span');k.className='kbd pf-hide';a.appendChild(k)}
      p.querySelectorAll('.kc-ana,.kc-spec,.kc-mat,.kc-var').forEach(function(e){e.classList.add('pf-hide')});
      var nm=p.querySelector('.productName');if(!nm)return;
      if(f.km){nm.style.setProperty('min-height','0','important');['min-height','height'].forEach(function(k){a.style.setProperty(k,k=='height'?'auto':'0','important')});}
      if(!p.querySelector('.pf-l2')){
        var l2=document.createElement('div');l2.className='pf-l2';l2.innerHTML='<b style="background:'+RK[f.x[0]]+'">'+f.x[0]+'</b>'+f.x[1]+'<i>· '+f.ser+'</i>';
        var l3=document.createElement('div');l3.className='pf-l3';l3.innerHTML=f.km?f.o[0]+' ölçü: <span>'+f.o[1]+' mm · 3xD, 5xD</span>':OLC[f.k]+' ölçü: <span>'+(RNG[f.k]||'Ø1 – Ø20 mm')+'</span>';
        nm.parentNode.insertBefore(l3,nm.nextSibling);nm.parentNode.insertBefore(l2,nm.nextSibling);
      }
    });
  }
  function filt(){
    if(!/^\/parmak-frezeler\/?$/.test(location.pathname)||document.getElementById('pf-filt'))return;
    var list=document.querySelector('.ProductList,.productList,#ProductPageProductList');if(!list)return;
    var q=decodeURIComponent((location.search.match(/[?&]filtre=([^&]*)/)||[])[1]||''),cur=+((q.match(/td-5\|(\d+)/)||[])[1]||0);
    var h='<span class="sl">Malzeme seç</span><a href="/parmak-frezeler"'+(cur?'':' class="on"')+'>Tümü</a>';
    ['P','M','H','N','S'].forEach(function(L){var k=Object.keys(MAT).filter(function(x){return MAT[x][0]===L})[0];h+='<a href="/parmak-frezeler?filtre=td-5|'+FV[L]+'"'+(cur===FV[L]?' class="on"':'')+'><b style="background:'+RK[L]+'">'+L+'</b>'+MAT[k][1]+'</a>'});
    var d=document.createElement('div');d.id='pf-filt';d.innerHTML=h;list.parentNode.insertBefore(d,list);
  }
  function run(){addCss();kart();filt()}
  var T;function q(){clearTimeout(T);T=setTimeout(run,200)}
  function init(){run();new MutationObserver(q).observe(document.body,{childList:true,subtree:true})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
