/* KALDOR rozet.js – ÖNERİLEN rozeti (liste kartları: kategori, filtre, arama, ana sayfa)
   Liste: ürün adresinin son parçası (slug). Yeni ürün eklemek için L dizisine adres ekle. */
(function(){
  var L=[
    'cnmg-celik-genel-isleme-yari-finis-torna-ucu',
    'wnmg-celik-genel-isleme-yari-finis-torna-ucu',
    'snmm-celik-agir-kaba-torna-ucu',
    'cnmg-paslanmaz-genel-isleme-yari-finis-torna-ucu',
    'dnmg-paslanmaz-yari-finis-torna-ucu',
    'cnmg-dokme-demir-genel-isleme-torna-ucu-zk',
    'cnmg-super-alasim-genel-isleme-yari-finis-torna-ucu',
    'cnmg-sertlestirilmis-celik-genel-isleme-yari-finis-torna-ucu'
  ];
  var css='.kd-oner{position:absolute;left:10px;bottom:10px;z-index:3;display:inline-flex;align-items:center;gap:4px;'+
    'background:#162B4D;color:#fff;font:700 11px/1 Inter,Manrope,sans-serif;letter-spacing:.06em;padding:5px 8px;border-radius:3px;pointer-events:none}'+
    '.kd-oner b{color:#F2B33D;font-size:11px}';
  function addCss(){if(document.getElementById('kd-oner-css'))return;var s=document.createElement('style');s.id='kd-oner-css';s.textContent=css;(document.head||document.documentElement).appendChild(s)}
  function slug(h){return (h||'').split('?')[0].split('#')[0].replace(/\/+$/,'').replace(/^.*\//,'')}
  function run(){
    var cs=document.querySelectorAll('.productItem');
    for(var i=0;i<cs.length;i++){
      var c=cs[i];if(c.querySelector('.kd-oner'))continue;
      var a=c.querySelector('a.detailLink,a[href]');if(!a||L.indexOf(slug(a.getAttribute('href')))<0)continue;
      var im=c.querySelector('.productImage');if(!im)continue;
      if(getComputedStyle(im).position==='static')im.style.position='relative';
      var b=document.createElement('span');b.className='kd-oner';b.innerHTML='<b>★</b>ÖNERİLEN';im.appendChild(b);
    }
  }
  function start(){addCss();run();var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,150)}).observe(document.body,{childList:true,subtree:true})}
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
