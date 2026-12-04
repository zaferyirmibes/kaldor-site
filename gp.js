window.GPL=async function(){ if(!window.__GPL) window.__GPL=await fetch('https://raw.githubusercontent.com/zaferyirmibes/kaldor-site/main/gplan.json',{cache:'reload'}).then(r=>r.json()); return __GPL; };
window.GFR=async function(){ const sl=ms=>new Promise(r=>setTimeout(r,ms)); var fr; for(let k=0;k<40;k++){fr=document.querySelector('iframe[id^=fancybox-frame]'); if(fr&&fr.contentDocument&&fr.contentWindow.jQuery&&fr.contentWindow.Admin_UrunResimYukleme&&fr.contentDocument.querySelectorAll('ul.urunResimler > li').length) return fr; await sl(400);} return null; };
window.GLI=function(fr){ return [...fr.contentDocument.querySelectorAll('ul.urunResimler > li')].map(li=>[li.id,li.querySelector('img').src.split('/').pop()]); };
window.GPS=async function(id){
 const sl=ms=>new Promise(r=>setTimeout(r,ms)); await GPL(); var pl=__GPL[String(id)]; if(!pl) return {id:id,err:'noplan'};
 var fr=await GFR(); if(!fr) return {id:id,err:'noframe'};
 var w=fr.contentWindow, d=fr.contentDocument; var before=GLI(fr); window.__B=before;
 var blob=await fetch('https://raw.githubusercontent.com/zaferyirmibes/kaldor-site/main/'+pl[0]).then(r=>r.ok?r.blob():null); if(!blob) return {id:id,err:'nofetch'};
 var file=new w.File([blob],'teknik-resim.jpg',{type:'image/jpeg'}); var dt=new w.DataTransfer(); dt.items.add(file); var inp=d.getElementById('fuResim'); inp.files=dt.files; inp.dispatchEvent(new w.Event('change',{bubbles:true}));
 await sl(1200); var b=[...d.querySelectorAll('a,button,input')].find(e=>/Resimleri Yükle/.test(e.textContent||e.value)); b.click();
 var hasOld=pl[1]&&before.some(x=>x[1]===pl[1]); var n=before.length+1;
 return {id:id,n:n,hasOld:hasOld,ex:hasOld?125+150*(n-1):0,before:before.map(x=>x[1]).join(' ')};
};
window.GPF=async function(id,ex){
 const sl=ms=>new Promise(r=>setTimeout(r,ms)); await GPL(); var pl=__GPL[String(id)], old=pl[1]; var fr=document.querySelector('iframe[id^=fancybox-frame]'); var w=fr.contentWindow, d=fr.contentDocument;
 var before=window.__B||[]; var nid=null, after;
 var ov0=document.getElementById('__ov'); if(ov0) ov0.remove();
 for(let k=0;k<50;k++){ after=GLI(fr); var n=after.find(x=>!before.some(y=>y[0]===x[0])); if(n){nid=n[0];break;} await sl(500); }
 const bail=(m)=>{ var ov=document.createElement('div'); ov.id='__ov2'; ov.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2147483647;background:rgba(0,0,0,0)'; document.body.appendChild(ov); return {id:id,err:m,list:(after||[]).map(x=>x[1]).join(' ')}; };
 if(!nid){ var ov=document.createElement('div'); ov.id='__ov'; ov.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2147483647;background:rgba(0,0,0,0)'; document.body.appendChild(ov); return {id:id,err:'wait'}; }
 await sl(1500); after=GLI(fr);
 var oldLi=old?after.find(x=>x[1]===old):null;
 var rest=after.map(x=>x[0]).filter(x=>x!==nid&&(!oldLi||x!==oldLi[0]));
 var order=[rest[0],nid].concat(rest.slice(1)); if(oldLi) order.push(oldLi[0]);
 var $=w.jQuery, ul=$('ul.urunResimler'); order.forEach(x=>ul.append(ul.find('li#'+x)));
 var ta=ul.sortable('toArray'); var res=w.Admin_UrunResimYukleme.UpdateOrder(ta,parseInt(w.getQueryStringByName('KartID')));
 if(res.error) return bail('orderErr');
 if(!oldLi) return bail('noold-ok');
 var li=d.getElementById(oldLi[0]); var bt=[...li.querySelectorAll('button')].find(x=>/^\s*Sil\s*$/.test(x.textContent)); var r=bt.getBoundingClientRect(), fr2=fr.getBoundingClientRect(), f=1406/innerWidth; var co=[Math.round((fr2.left+r.left+r.width/2)*f),Math.round((fr2.top+r.top+r.height/2)*f)];
 if(Math.abs(co[0]-ex)>4||Math.abs(co[1]-561)>4) return bail('coord '+co.join(','));
 return {id:id,ok:1,nid:nid,old:oldLi[1],co:co.join(',')};
};
window.GV=async function(){ const sl=ms=>new Promise(r=>setTimeout(r,ms)); await sl(3000); var fr=document.querySelector('iframe[id^=fancybox-frame]'); if(!fr) return 'noframe'; return GLI(fr).map(x=>x[1]).join(' '); };
'gp ok';
