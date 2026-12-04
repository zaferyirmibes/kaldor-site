window.GP=async function(id){
 const sl=ms=>new Promise(r=>setTimeout(r,ms));
 if(!window.__GPL) window.__GPL=await fetch('https://raw.githubusercontent.com/zaferyirmibes/kaldor-site/main/gplan.json',{cache:'reload'}).then(r=>r.json());
 var pl=__GPL[String(id)]; if(!pl) return {id:id,err:'noplan'};
 var gf=pl[0], old=pl[1];
 var fr,d,w;
 for(let k=0;k<30;k++){fr=document.querySelector('iframe[id^=fancybox-frame]'); if(fr&&fr.contentDocument&&fr.contentWindow.jQuery&&fr.contentDocument.querySelectorAll('ul.urunResimler > li').length) break; await sl(500);}
 if(!fr) return {id:id,err:'noframe'};
 w=fr.contentWindow; d=fr.contentDocument;
 const L=()=>[...d.querySelectorAll('ul.urunResimler > li')].map(li=>[li.id,li.querySelector('img').src.split('/').pop()]);
 var before=L();
 if(window.__GPDONE&&__GPDONE[id]) return {id:id,err:'already'};
 var blob=await fetch('https://raw.githubusercontent.com/zaferyirmibes/kaldor-site/main/'+gf).then(r=>r.ok?r.blob():null);
 if(!blob) return {id:id,err:'nofetch'};
 var file=new w.File([blob],'teknik-resim.jpg',{type:'image/jpeg'});
 var dt=new w.DataTransfer(); dt.items.add(file); var inp=d.getElementById('fuResim'); inp.files=dt.files; inp.dispatchEvent(new w.Event('change',{bubbles:true}));
 await sl(1200);
 var b=[...d.querySelectorAll('a,button,input')].find(e=>/Resimleri Yükle/.test(e.textContent||e.value)); b.click();
 var after=before, nid=null;
 for(let k=0;k<40;k++){ await sl(500); after=L(); var n=after.find(x=>!before.some(y=>y[0]===x[0])); if(n){nid=n[0];break;} }
 if(!nid) return {id:id,err:'noupload',before:before.map(x=>x[1])};
 await sl(800); after=L();
 var oldLi=old?after.find(x=>x[1]===old):null;
 var rest=after.map(x=>x[0]).filter(x=>x!==nid&&(!oldLi||x!==oldLi[0]));
 var order=[rest[0],nid].concat(rest.slice(1)); if(oldLi) order.push(oldLi[0]);
 var $=w.jQuery, ul=$('ul.urunResimler'); order.forEach(x=>ul.append(ul.find('li#'+x)));
 var ta=ul.sortable('toArray'); var res=w.Admin_UrunResimYukleme.UpdateOrder(ta,parseInt(w.getQueryStringByName('KartID')));
 var co=null;
 if(oldLi){ var li=d.getElementById(oldLi[0]); li.scrollIntoView({block:'center'}); await sl(300); var bt=[...li.querySelectorAll('button')].find(x=>/^\s*Sil\s*$/.test(x.textContent)); var r=bt.getBoundingClientRect(), fr2=fr.getBoundingClientRect(), f=1406/innerWidth; co=[Math.round((fr2.left+r.left+r.width/2)*f),Math.round((fr2.top+r.top+r.height/2)*f)]; }
 return {id:id,nid:nid,old:oldLi?oldLi[1]:null,order:ta.join(','),ordErr:res.error&&res.error.Message||null,co:co};
};
window.GV=async function(){ const sl=ms=>new Promise(r=>setTimeout(r,ms)); await sl(2500); var fr=document.querySelector('iframe[id^=fancybox-frame]'); var d=fr.contentDocument; return [...d.querySelectorAll('ul.urunResimler > li')].map(li=>li.id+':'+li.querySelector('img').src.split('/').pop()).join(' '); };
'gp ok';
