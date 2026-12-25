/* KALDOR uç (insert) detay v1.2 (05.12.2026: RCMT/RCMX yuvarlak uç + MGMN/MRMN kanal ucu + diş ucu desteği) — standart: tutucu detay (BT40 ER Pens CORE) düzeni, aynı ölçüler.
   Ürün listesi + teknik resim harf yerleri + resim tablosundan ek ölçüler udata.js'te (window.KUD_P, window.KUD_L). */
(function () {
  var IMG = 'https://static.ticimax.cloud/75802/uploads/urunresimleri/buyuk/';
  var WA = '905013335887';
  var KH = 60, PANEL = 432;
  var MATS = [['Sertleştirilmiş Çelik', 'H'], ['Süper Alaşım', 'S'], ['Paslanmaz', 'M'], ['Döküm', 'K'], ['Çelik', 'P'], ['Alüminyum', 'N']];
  var ISOC = { P: ['#1F5FBF', '#fff'], M: ['#F2C200', '#14284B'], K: ['#D62828', '#fff'], S: ['#E07B00', '#fff'], H: ['#7A8594', '#fff'], N: ['#2E9E4F', '#fff'] };
  var FSIRA = ['CNMG', 'DNMG', 'WNMG', 'TNMG', 'SNMG', 'VNMG', 'CCMT', 'DCMT', 'TCMT', 'SCMT', 'VBMT', 'CNMA', 'DNMA', 'WNMA', 'TNMA', 'SNMA', 'VNMA', 'CNMM', 'SNMM', 'RCMT', 'RCMX'];
  function coz(nm) {
    var f = (nm.match(/^([A-Z]{4})\s/) || [])[1] || '';
    var mat = '', iso = ''; for (var i = 0; i < MATS.length; i++) if (nm.indexOf(MATS[i][0]) >= 0) { mat = MATS[i][0]; iso = MATS[i][1]; break; }
    var tip = /Torna Ucu/i.test(nm) ? 'Torna Ucu' : /Freze Ucu/i.test(nm) ? 'Freze Ucu' : (/Kanal/i.test(nm) ? 'Kanal Ucu' : /Diş/i.test(nm) ? 'Diş Ucu' : 'Uç');
    var agir = /Ağır Kaba/i.test(nm);
    return { f: f, mat: mat, iso: iso, tip: tip, agir: agir, torna: !!f && tip === 'Torna Ucu' && !/\//.test(nm) };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function eur(v) { return v.toFixed(2).replace('.', ',') + ' €'; }
  function tl(v) { return Math.round(v).toLocaleString('tr-TR') + ' TL'; }
  function nk(s) { return String(s || '').toLocaleLowerCase('tr-TR').replace(/mm|ø|ø|\s|·|°|\.|\*/g, ''); }
  function sk0(s) { return parseFloat(String(s || '').replace(/^[^\d]*/, '').replace(',', '.')) || 0; }
  function sayi(s) { var x = parseFloat(String(s || '').replace(/[^\d,.]/g, '').replace(',', '.')); return isNaN(x) ? 0 : x; }
  var CSS = '#kpd .sp .pz .pl{display:block;font-size:11.5px;font-weight:600;letter-spacing:.05em;color:#7A8594;margin:0 0 6px;line-height:1.35}#kpd{font-family:Inter,system-ui,sans-serif;color:#0E1A2B;margin:8px 0 28px}#kpd *{box-sizing:border-box}' +
    '#kpd .h{display:flex;flex-wrap:wrap;gap:28px;align-items:stretch}' +
    '#kpd .g{flex:1 1 460px;max-width:570px;min-width:0;display:flex;gap:10px;align-items:flex-start}' +
    '#kpd .th{display:flex;flex-direction:column;gap:10px;flex:none}#kpd .th button{width:76px;height:76px;padding:0;border-radius:8px;border:2px solid #E3E7EE;background:#fff;cursor:pointer;overflow:hidden}#kpd .th button.on{border-color:#1F4E8C}#kpd .th img{width:100%;height:100%;object-fit:contain}' +
    '#kpd .big{flex:1 1 auto;min-width:0;background:#fff;border:1px solid #E3E7EE;border-radius:12px;overflow:hidden;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center}#kpd .big img{width:100%;height:100%;object-fit:contain}#kpd .big{position:relative}#kpd .big .zm{position:absolute;inset:0;clip-path:inset(30% 41.5% 17% 41.5%);transform:scale(1.55);transform-origin:50% 56%;pointer-events:none;filter:contrast(1.05)}#kpd .big img.cz{padding:6px;background:#fff}' +
    '#kpd .r{flex:1 1 420px;min-width:0;display:flex;flex-direction:column;gap:18px}' +
    '#kpd .et{font-size:12px;font-weight:700;letter-spacing:.08em;color:#5B6675}#kpd h1.t{margin:6px 0 8px;font-size:30px;line-height:1.2;font-weight:800;color:#14284B}' +
    '#kpd .iso{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;font-weight:700;font-size:13px}' +
    '#kpd .ml{display:flex;align-items:center;gap:8px;font-size:14px}#kpd p.d{margin:0;max-width:600px;font-size:15px;line-height:1.6;color:#36414F}#kpd .mid{display:flex;flex-wrap:wrap;gap:14px;align-items:stretch}' +
    '#kpd .cz{flex:0 1 auto;display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;background:#fff;border:1px solid #E3E7EE;border-radius:10px;padding:10px 14px;max-width:520px}#kpd .cz img{width:300px;max-width:100%;height:130px;object-fit:cover}' +
    '#kpd .lg{display:grid;grid-template-columns:26px auto;gap:5px 8px;font-size:13px;color:#5B6675}#kpd .lg b{color:#0E1A2B}' +
    '#kpd .bt{margin-top:10px;display:flex;flex-direction:column;gap:12px}#kpd .bb{display:flex;gap:10px;flex-wrap:wrap}' +
    '#kpd a.pr{flex:none;padding:0 26px;height:48px;border-radius:8px;background:#14284B;color:#fff;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;font-size:15px;font-weight:700}' +
    '#kpd a.wa{height:48px;padding:0 16px;border:1px solid #D5DBE4;border-radius:8px;background:#fff;display:inline-flex;align-items:center;gap:6px;text-decoration:none;font-size:14px;font-weight:600;color:#1A6B3A}' +
    '#kpd .bs{flex:0 1 auto;max-width:600px;background:#fff;border:1px solid #E3E7EE;border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-size:13px;color:#5B6675}#kpd .bs .k{font-size:11.5px;font-weight:700;letter-spacing:.06em}' +
    '#kpd .bs .ln{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px}#kpd .bs .ln>span{min-width:132px}#kpd .bs a{color:#1F4E8C;font-weight:600;text-decoration:none}#kpd .inf{font-size:13px;color:#5B6675;display:flex;flex-wrap:wrap;gap:4px 14px}#kpd .inf b{color:#0E1A2B;font-weight:600}#kpd .inf i{font-style:normal;color:#C9D2DE}#kpd a.by{color:#1F4E8C;font-weight:600;text-decoration:underline;text-underline-offset:3px}#kpd a.by:hover{color:#14284B}#kpd .bz{margin-top:28px}' +
    '#kpd .lw{display:flex;gap:20px;align-items:flex-start;margin-top:24px}#kpd .lw .ls{flex:1 1 auto;min-width:0}#kpd .sp{flex:0 0 380px;position:sticky;top:16px;background:#fff;border:1px solid #E3E7EE;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:10px}#kpd .sp .k{font-size:11.5px;font-weight:700;letter-spacing:.06em;color:#5B6675}#kpd .sp img{width:100%;height:auto;display:block}#kpd .czw{position:relative}#kpd .ov{position:absolute;display:none;background:rgba(255,255,255,.94);color:#C2410C;font:500 12px/1.15 Inter,sans-serif;letter-spacing:-.1px;padding:0 2px;border-radius:3px;white-space:nowrap;transform:translate(-50%,-50%)}#kpd .ov.l{transform:translateY(-50%)}#kpd .ov.r{transform:translate(-100%,-50%)}#kpd .sp .lg{grid-template-columns:26px auto 26px auto}#kpd .sel{background:#F4F6F9;border-radius:8px;padding:10px 12px;font-size:13px;color:#36414F;line-height:1.5}#kpd .sel b{color:#14284B}#kpd .rw[data-r]:hover{background:#F4F8FD}#kpd .ls{background:#fff;border:1px solid #E3E7EE;border-radius:12px}#kpd .sh{position:sticky;top:0;z-index:5;background:#fff;border-radius:12px 12px 0 0;box-shadow:0 6px 10px -8px rgba(14,26,43,.25)}#kpd .ft{border-radius:0 0 12px 12px}' +
    '#kpd .lh{padding:14px 16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}#kpd .lh h2{margin:0;font-size:18px;font-weight:700}' +
    '#kpd .fl{display:flex;gap:6px;flex-wrap:wrap}#kpd .fl button{height:34px;padding:0 12px;border:1px solid #D5DBE4;border-radius:999px;background:#fff;font:600 12.5px Inter,sans-serif;color:#36414F;cursor:pointer}#kpd .fl button.on{border:2px solid #1F4E8C;background:#EAF1FA;color:#14284B;font-weight:700}' +
    '#kpd .nt{padding:0 16px 10px;font-size:12.5px;color:#5B6675}' +
    '#kpd .tw{overflow-x:auto}@media(max-width:999px){#kpd .tb{min-width:820px}}#kpd .rw{display:grid;grid-template-columns:var(--kc,.8fr .6fr .6fr .6fr .8fr 1.6fr 1.2fr 1fr 2.1fr);align-items:center;gap:8px;padding:7px 16px;font-size:13.5px;border-top:1px solid #EEF1F5}' +
    '#kpd .rw.hd{background:#14284B;color:#fff;font-size:12px;font-weight:700;padding:10px 16px;border:0}#kpd .sk{color:#5B6675;font-size:12.5px}#kpd small.tr{display:block;font-size:11.5px;color:#5B6675;font-weight:500}#kpd .tl{font-size:12.5px;font-weight:600;color:#8A5300}#kpd .tl:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#B86E00;margin-right:6px}' +
    '#kpd .ac{display:flex;align-items:center;gap:6px}#kpd .qt{display:flex;align-items:center;border:1px solid #D5DBE4;border-radius:6px;height:34px}#kpd .qt button{width:30px;height:32px;border:0;background:transparent;font-size:16px;cursor:pointer;color:#14284B}#kpd .qt span{min-width:28px;text-align:center;font-weight:700;font-size:13px}' +
    '#kpd .b1{height:34px;padding:0 12px;border:0;border-radius:6px;background:#14284B;color:#fff;font:700 12.5px Inter,sans-serif;cursor:pointer}#kpd .b2{height:34px;padding:0 12px;border:1px solid #C9D2DE;border-radius:6px;background:#fff;color:#14284B;font:700 12.5px Inter,sans-serif;cursor:pointer}#kpd .b2.on{border:2px solid #1F4E8C;background:#EAF1FA}#kpd .ok{height:34px;padding:0 10px;border-radius:6px;background:#E6F3EA;color:#1A6B3A;display:inline-flex;align-items:center;font-size:12.5px;font-weight:700}' +
    '#kpd .ft{padding:12px 16px;border-top:1px solid #E3E7EE;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:#F8FAFC;font-size:13.5px;color:#5B6675}#kpd .ft button{height:38px;padding:0 14px;border:0;border-radius:8px;background:#1A6B3A;color:#fff;font:700 13.5px Inter,sans-serif;cursor:pointer}' +
    '#kpd .tt{margin-top:24px}#kpd .tt h2{margin:0 0 6px;font-size:17px;font-weight:700}#kpd .tt .s{font-size:13.5px;color:#5B6675;margin-bottom:12px}#kpd .cg{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}#kpd .cg a{background:#fff;border:1px solid #E3E7EE;border-radius:12px;padding:14px 16px;text-decoration:none;color:#0E1A2B;display:flex;flex-direction:column;gap:4px}#kpd .cg a span{font-size:13px;color:#5B6675}#kpd .cg a i{font-style:normal;font-size:13px;font-weight:600;color:#1F4E8C}' +
    '#kpd-bar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#14284B;color:#fff;padding:12px 16px;font-family:Inter,sans-serif;display:none}#kpd-bar .in{max-width:1240px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px}#kpd-bar a{height:40px;padding:0 18px;border-radius:8px;background:#fff;color:#14284B;display:inline-flex;align-items:center;text-decoration:none;font-weight:700}';

  CSS += '#kpd .gz{margin-top:24px;display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}#kpd .gz>div{flex:1 1 420px;background:#fff;border:1px solid #E3E7EE;border-radius:12px;padding:14px 16px}#kpd .gz h2{margin:0 0 10px;font-size:17px;font-weight:700}#kpd .gz table{width:100%;border-collapse:collapse;font-size:13.5px}#kpd .gz td,#kpd .gz th{text-align:left;padding:7px 8px;border-top:1px solid #EEF1F5;vertical-align:top}#kpd .gz th{color:#5B6675;font-weight:600;width:38%}' +
    '#kpd .bg{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:5px;background:#14284B;color:#fff;font-weight:700;font-size:12.5px;letter-spacing:.03em}#kpd .crp{position:relative;overflow:hidden}#kpd .crp img{position:absolute;left:0;width:100%}#kpd .kuyw{margin-top:24px}#kpd .sp .lg{grid-template-columns:auto 1fr auto 1fr;column-gap:8px}#kpd .rw.hd{font-size:13.5px;font-weight:600;letter-spacing:.01em}#kpd .rw .ac{justify-content:flex-end}#kpd .rw span.c{text-align:center}#kpd .rw.hd span:last-child{text-align:right}#kpd .lw .ls{flex:1 1 auto}#kpd .lw .sp{flex:1 1 380px;max-width:640px}#kpd .rw[data-r]{padding-top:9px;padding-bottom:9px}#kpd .rw[data-r]:nth-child(even){background:#FAFBFD}#kpd .sp .ov{font-size:10.5px;background:#fff;padding:0 1px;line-height:1.1;letter-spacing:-.1px;text-align:center;box-sizing:border-box;display:none}#kpd .sp .ov.v{transform:translate(-50%,-50%) rotate(-90deg)}#kpd .tw .tb{min-width:0}@media(max-width:1500px){#kpd .lw .ls{flex:1 1 auto}}#kpd .not{font-size:13px;color:#8A5300;background:#FFF6E5;border-radius:6px;padding:6px 10px;align-self:flex-start}';
  CSS += '#kpd.cmp .ac{gap:4px}#kpd.cmp .rw .b1{padding:0 9px;font-size:12px}#kpd.cmp .qt button{width:24px}#kpd.cmp .qt span{min-width:40px}#kpd.cmp .rw .tl{font-size:12px}#kpd.cmp .sp{padding:16px}#kpd.cmp .sp .sel{padding:14px 14px}#kpd.cmp .pz .pm b{font-size:23px}' +
    '#kpd .sp.nocz{display:none}#kpd .rw small.s2{display:block;font-size:11px;letter-spacing:-.1px;line-height:1.3;color:#7A8594;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#kpd .rw b small.s2{font-weight:400}' +
    '#kpd .isob{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:5px;font-weight:800;font-size:13px}#kpd .gz .kv p{margin:0 0 8px;font-size:13.5px;line-height:1.55;color:#36414F}#kpd .gz .kv ul{margin:0 0 8px;padding-left:18px;font-size:13.5px;line-height:1.55;color:#36414F}#kpd .gz .kv li{margin-bottom:4px}#kpd .gz .kv .nt2{font-size:12.5px;color:#7A8594}' +
    '#kpd .rw small.sk2{font-size:10.5px;letter-spacing:-.2px}#kpd .bs .ln.im{gap:6px 6px;align-items:center}#kpd .bs .ic{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px 0 4px;border:1px solid #D5DBE4;border-radius:6px;background:#fff;font-size:12.5px;font-weight:600;color:#14284B;text-decoration:none}#kpd .bs a.ic:hover{border-color:#1F4E8C;background:#F4F8FD}#kpd .bs .ic i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:4px;font-size:11.5px;font-weight:800}#kpd .bs .ic.on{border-width:2px;background:#F7F9FC;padding-left:3px}#kpd .bs .ic.off{opacity:.38;font-weight:500}#kpd .bs .icur{color:#14284B;font-weight:700}#kpd .bs .ioff{color:#A3ACB8}#kpd .bs .ln{flex-wrap:nowrap}#kpd .bs .ln>span{flex:none;width:132px;min-width:132px}#kpd .bs .lk{flex:1 1 auto;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px}#kpd .lw{flex-wrap:wrap}#kpd .tw{overflow-x:auto}#kpd .r{gap:26px}#kpd .et{margin-bottom:4px}#kpd h1.t{margin:8px 0 12px}#kpd p.d{line-height:1.75}#kpd .bt{margin-top:0;gap:16px}#kpd .bs{padding:16px 20px;gap:12px}#kpd .bs .lk{row-gap:6px}#kpd .sp{padding:20px}#kpd .sp .lg{row-gap:9px;margin-top:6px}#kpd .h{margin-bottom:12px}#kpd .grh{padding:9px 16px 7px;background:#F1F4F8;border-top:1px solid #E3E7EE;font-size:13px;font-weight:700;color:#14284B;letter-spacing:.01em}#kpd .grh span{font-weight:500;color:#5B6675}#kpd .sp .sel{background:#F4F6F9;border:1px solid #E3E7EE;border-radius:10px;padding:14px 16px;font-size:13.5px;line-height:1.4}#kpd .sel .st{font-size:16px;font-weight:700;color:#14284B;margin-bottom:10px}#kpd .sel .st span{font-weight:500;color:#5B6675;font-size:14px}#kpd .sel .sg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 10px;margin-bottom:12px}#kpd .sel .sg div{display:flex;flex-direction:column}#kpd .sel .sg span{font-size:11.5px;color:#7A8594}#kpd .sel .sg b{font-size:14.5px;color:#14284B}#kpd .sel .sg small{font-size:11px;color:#7A8594}#kpd .sel .sf{display:flex;gap:10px;margin-bottom:10px}#kpd .sel .sf div{flex:1;background:#fff;border:1px solid #E3E7EE;border-radius:8px;padding:8px 10px;display:flex;flex-direction:column}#kpd .sel .sf span{font-size:11.5px;color:#7A8594}#kpd .sel .sf b{font-size:18px;color:#14284B}#kpd .sel .sf small{font-size:11.5px;color:#5B6675}#kpd .sel .sk3{font-size:12px;color:#7A8594}#kpd .sp .sel{background:#fff;border:1px solid #E3E7EE;padding:16px 18px}#kpd .pz .pl{font-size:13px;color:#7A8594;margin-bottom:4px}#kpd .pz .pm{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 12px}#kpd .pz .pm b{font-size:30px;font-weight:800;color:#14284B;letter-spacing:-.01em}#kpd .pz .pm span{font-size:17px;font-weight:700;color:#14284B}#kpd .pz .pm i{font-style:normal;font-size:14px;color:#7A8594}#kpd .pz .pk{font-size:13px;color:#7A8594;margin-top:2px}#kpd .pz .pa{display:flex;align-items:baseline;gap:10px;margin-top:12px;padding-top:10px;border-top:1px solid #EEF1F5;font-size:13.5px;color:#5B6675}#kpd .pz .pa b{font-size:16px;color:#14284B}#kpd .pz .pa em{font-style:normal;color:#7A8594}#kpd .pz .pb{font-size:20px;font-weight:700;color:#14284B}#kpd .lw .sp{position:sticky;top:12px;align-self:flex-start}#kpd .sp .sel{margin:0 0 16px}#kpd .sp .lg1{font-size:12px;color:#7A8594;line-height:1.6;margin-top:10px}#kpd .sp .lg1 b{color:#36414F;font-weight:600}#kpd .pz .pt{font-size:16px;font-weight:700;color:#14284B;margin-top:2px}#kpd .pz .pt i{font-style:normal;font-weight:500;font-size:13px;color:#7A8594}#kpd .pz .pk{margin-top:6px}#kpd .pz .pl{font-size:14px;font-weight:600;color:#14284B;margin-bottom:6px}#kpd .pz .pm b{font-size:26px;font-weight:700}#kpd .rw[data-r]{cursor:pointer}#kpd .rw[data-r].sec,#kpd .rw[data-r].sec:nth-child(even){background:#E8F0FB;box-shadow:inset 3px 0 0 #1F4E8C}#kpd .qt span{min-width:44px;text-align:center;white-space:nowrap}#kpd .rw .b1,#kpd .rw .tl{white-space:nowrap}';
  function build() {
    var m = window.productDetailModel, P = window.KUD_P; if (!m || !P || document.getElementById('kpd')) return;
    var me = null; P.forEach(function (p) { if (p[0] === m.productId) me = p; }); if (!me) return;
    var anchor = document.querySelector('.ProductDetail'); if (!anchor) return;
    var N = coz(me[2]); var SH = /\bPCD\b/.test(me[2]) ? 'PCD' : /Solid CBN/i.test(me[2]) ? 'Solid CBN' : /\bCBN\b/.test(me[2]) ? 'CBN' : ''; var FRZ = N.tip === 'Freze Ucu'; var KNL = N.tip === 'Kanal Ucu', DIS = N.tip === 'Diş Ucu', HOL = (DIS || KNL || /Kesme/i.test(me[2])) && /Kater|Barası|Gövdesi|Başlığı/i.test(me[2]), HKN = HOL && !DIS, DK = HOL; if (HOL) { KNL = false; DIS = true; }
    /* tablolar */
    var gen = null, olc = null, alan = document.querySelector('#divUrunOzellikAlani');
    [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) {
      var r0 = t.querySelector('tr'); if (!r0) return; var h0 = r0.children[0] ? r0.children[0].textContent.trim() : '';
      if (/^İşlem|^Ölçü/i.test(h0) && r0.children.length >= 3) { if (!olc) olc = t; } else if (!gen && r0.children.length === 2) gen = t;
    });
    var genR = {}, genL = []; if (gen) [].forEach.call(gen.querySelectorAll('tr'), function (tr) { var c2 = tr.children; if (c2.length >= 2) { var k = c2[0].textContent.trim(), v = (c2[1].innerText || c2[1].textContent).trim(); genR[k] = v; genL.push([k, v]); } });
    /* ölçü tablosu: İşlem | Ölçü | IC | s | r | ap | fn */
    if (DK) N.f = (me[2].match(/^(S[EN][RL]\s*\d\d)/) || [])[1] || N.f;
    if (DIS && !DK) { N.f = (String(genR['Form'] || '').match(/^(\d\d[EI][RL])/) || me[2].match(/^(\d\d[EI][RL])\b/) || [])[1] || N.f; N.mat = String(genR['İş parçası malzemesi'] || genR['Malzeme'] || '').replace(/\s*\(.*$/, '').trim() || N.mat; }
    if (KNL) { var mz0 = String(genR['Malzeme'] || ''); N.mat = mz0.replace(/\s*\(.*$/, '').trim() || N.mat; N.iso = (mz0.match(/ISO\s+([A-Z\/]+)/) || [])[1] || N.iso; }
    if (FRZ) { var mz1 = String(genR['İş parçası malzemesi'] || genR['Malzeme'] || ''); N.mat = mz1.replace(/\s*\(.*$/, '').trim() || 'Çelik / Paslanmaz / Döküm'; N.iso = (mz1.match(/ISO\s+([A-Z])/) || [])[1] || 'P'; }
    function hdAd(h) { h = h.replace(/\s*\((mm|mm\/dev)\)/i, '').trim(); if (FRZ) { if (/^(I\.C|L \(IC\)|Çap d)$/i.test(h)) return 'IC'; if (h === 'Re') return 'r'; if (/^(d|Ød|d1? \(delik\))$/i.test(h)) return 'Ød'; if (/^bs \(silici\)$/i.test(h)) return 'bs'; } if (/^Genişlik\s+b$/i.test(h)) return 'b'; if (/^Uç boyu\s+l$/i.test(h)) return 'l'; var fm0 = h.match(/fn\s*[–-]\s*(.+)$/i); if (fm0) return 'fn ' + fm0[1].trim().toLocaleLowerCase('tr-TR'); if (/^IC/i.test(h) || (h === 'd' && N.f.charAt(0) === 'R')) return 'IC'; if (/^Adım P$/i.test(h)) return 'P'; if (/diş derinliği/i.test(h)) return 'h'; if (/paso sayısı/i.test(h)) return 'n'; if (h === 'd1' && !DK) return 'Ød'; if (/ap$/.test(h) || /Talaş derinliği/i.test(h)) return 'ap'; if (/fn$/.test(h) || /İlerleme/i.test(h)) return 'fn'; return h; }
    var Dh = [], Dr = {};
    if (olc) [].forEach.call(olc.querySelectorAll('tr'), function (tr, i) { var v = [].map.call(tr.children, function (x) { return x.textContent.trim(); }); if (!i) { Dh = v.map(hdAd); return; } var io = Dh.indexOf('İşlem'), oo = Dh.indexOf('Ölçü'); Dr[nk((io >= 0 ? v[io] : '') + (oo >= 0 ? v[oo] : v[0]))] = v; });
    var PAS = {}; if (DIS) { var ip = Dh.indexOf('P'); var io0 = Dh.indexOf('Ölçü'); Object.keys(Dr).forEach(function (k2) { var v2 = Dr[k2]; if (ip >= 0) Dr['p' + nk(v2[ip])] = v2; if (io0 >= 0) Dr['k' + nk(v2[io0]).replace(/^(\d\d)[eiı][rl]/, '$1')] = v2; }); [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) { var r0 = t.querySelector('tr'); if (!r0 || !/^Adım/i.test(r0.children[0].textContent.trim())) return; var hh = [].map.call(r0.children, function (x) { return hdAd(x.textContent.trim()); }); [].forEach.call(t.querySelectorAll('tr'), function (tr, i) { if (!i) return; var v = [].map.call(tr.children, function (x) { return x.textContent.trim(); }); var o = {}; hh.forEach(function (k, j) { o[k] = v[j]; }); PAS[nk(v[0])] = o; }); }); }
    /* talaş kırıcı kodları: "GF – finiş · MB – genel işleme · GR – kaba" */
    var TK = {}; String(genR['Talaş kırıcı'] || '').split('·').forEach(function (s) { var a = s.split(/\s+[–-]\s+/); if (a.length >= 2) TK[nk(a[1])] = a[0].trim(); });
    var EK = me[6] || { h: [], v: {} };
    /* varyasyonlar */
    var VD = {}; (m.productVariantData || []).forEach(function (v) { (VD[v.urunID] = VD[v.urunID] || []).push(v); });
    var ISL = [];
    var rows = (m.products || []).filter(function (p) { return p.aktif !== false; }).map(function (p) {
      var vs = (VD[p.id] || []).slice().sort(function (a, b) { return a.ekSecenekTipiSira - b.ekSecenekTipiSira; });
      var isl = '', olcu = ''; vs.forEach(function (x) { if (/İşlem/i.test(x.ekSecenekTipiTanim) || (DIS && /İşlenecek/i.test(x.ekSecenekTipiTanim))) isl = String(x.tanim).trim(); else if (/Ölçü/i.test(x.ekSecenekTipiTanim)) olcu = String(x.tanim).trim(); });
      if (!olcu && vs.length) olcu = String(vs[vs.length - 1].tanim).trim();
      if (isl && ISL.indexOf(isl) < 0) ISL.push(isl);
      var d = (DIS && !olcu && Object.keys(Dr).length && olc && olc.querySelectorAll('tr').length === 2 ? Dr[Object.keys(Dr)[0]] : null) || Dr[nk(isl + olcu)] || Dr[nk(olcu)] || (DIS ? Dr['p' + nk((String(olcu).match(/([\d,]+)\s*mm/) || [])[1] || '')] || Dr['k' + nk(String(olcu).split('·')[0])] : null) || null;
      var pr = (p.indirimliFiyati > 0 && p.indirimliFiyati < p.satisFiyati) ? p.indirimliFiyati : p.satisFiyati;
      var kd = p.urunAdediKademeDeger > 0 ? p.urunAdediKademeDeger : 1, mn = p.urunAdediMinimumDeger > 0 ? p.urunAdediMinimumDeger : kd;
      return { id: p.id, kod: p.stokKodu, isl: isl, olcu: olcu, d: d, gun: (p.tahminiTeslimSuresiGoster !== false && p.tahminiTeslimSuresi > 0) ? p.tahminiTeslimSuresi : '', fiyat: pr > 0 && window.KTEKLIF === false ? pr : 0, tlf: pr > 0 && window.KTEKLIF === false && p.satisFiyati > 0 ? (p.urunSepetFiyati || 0) * pr / p.satisFiyati : 0, kd: kd, mn: mn, kdv: p.kdvOrani > 0 ? p.kdvOrani : 20, kutu: 1, sepette: false, teklif: false };
    });
    if (!rows.length && DIS && m.mainVariantId && Object.keys(Dr).length) { var d0 = Dr[Object.keys(Dr)[0]], k0 = /–\s*TX$/.test(me[2]) ? 10 : 1, i0 = Dh.indexOf('Ölçü'); rows = [{ id: m.mainVariantId, kod: m.stockCode || '', isl: '', olcu: i0 >= 0 && d0 ? d0[i0] : '', d: d0, gun: '', fiyat: 0, tlf: 0, kd: k0, mn: k0, kdv: 20, kutu: 1, sepette: false, teklif: false }]; }
    if (!rows.length) return;
    var KUT = rows[0].kd > 1 ? rows[0].kd : 1;
    /* kolonlar */
    var ICK = { C: { '06': '6,35', '09': '9,525', '12': '12,7', '16': '15,875', '19': '19,05', '25': '25,4' }, D: { '07': '6,35', '11': '9,525', '15': '12,7' }, W: { '06': '9,525', '08': '12,7' }, T: { '11': '6,35', '16': '9,525', '22': '12,7' }, S: { '09': '9,525', '12': '12,7', '15': '15,875', '19': '19,05', '25': '25,4' }, V: { '11': '6,35', '16': '9,525' } };
    var SK = { '02': '2,38', 'T3': '3,97', '03': '3,18', '04': '4,76', '06': '6,35', '07': '7,94', '09': '9,52' };
    var kol = ['İşlem', 'Ölçü', 'IC', 's', 'r'].concat(EK.h || []).concat(['ap', 'fn']);
    kol.shift();
    if (DIS) kol = Dh.indexOf('P') >= 0 ? ['P'].concat(Dh.filter(function (k) { return ['Ölçü', 'İşlem', 'P'].indexOf(k) < 0; })).concat(['h', 'n'].filter(function (k) { return Dh.indexOf(k) < 0; })) : ['Ölçü'].concat(Dh.filter(function (k) { return k !== 'Ölçü' && k !== 'İşlem'; }));
    if (KNL) kol = ['Ölçü'].concat(Dh.filter(function (k) { return k !== 'İşlem' && k !== 'Ölçü'; }));
    if (FRZ) kol = ['Ölçü'].concat(Dh.filter(function (k) { return k !== 'İşlem' && k !== 'Ölçü'; }));
    rows.forEach(function (r) {
      var V = {}; V['İşlem'] = r.isl; V['Ölçü'] = r.olcu || (DIS && r.d && Dh.indexOf('Ölçü') >= 0 ? r.d[Dh.indexOf('Ölçü')] : '');
      ['IC', 's', 'r', 'ap', 'fn'].forEach(function (k) { var j = Dh.indexOf(k); V[k] = r.d && j >= 0 ? r.d[j] : '–'; });
      /* tabloda satırı olmayan ölçüler: IC / s / r ISO koddan (ör. 15 04 08 → IC 12,7 · s 4,76 · r 0,8) */
      var pc = String(r.olcu).split(/\s+/); if (pc.length === 3) { if (V.IC === '–' && ICK[N.f.charAt(0)] && ICK[N.f.charAt(0)][pc[0]]) V.IC = ICK[N.f.charAt(0)][pc[0]]; if (V.s === '–' && SK[pc[1]]) V.s = SK[pc[1]]; if (V.r === '–' && /^\d\d$/.test(pc[2]) && +pc[2] > 0) V.r = String(+pc[2] / 10).replace('.', ','); }
      var ek = (EK.v || {})[String(r.olcu).replace(/\s.*$/, '')]; (EK.h || []).forEach(function (k, j) { var jd = Dh.indexOf(k); V[k] = ek && ek[j] ? ek[j] : (r.d && jd >= 0 && r.d[jd] ? r.d[jd] : '–'); });
      if (DIS) { Dh.forEach(function (k, j) { if (V[k] == null || V[k] === '–') V[k] = r.d && r.d[j] ? r.d[j] : '–'; }); if (V.P === '–' || V.P == null) V.P = (String(r.olcu).match(/([\d,]+)\s*mm/) || [])[1] || '–'; var ps = PAS[nk(V.P)] || {}; if (Dh.indexOf('h') < 0) V.h = ps.h || '–'; if (Dh.indexOf('n') < 0) V.n = ps.n || '–'; }
      if (FRZ) Dh.forEach(function (k, j) { if (k !== 'İşlem' && k !== 'Ölçü' && (V[k] == null || V[k] === '–')) V[k] = r.d && r.d[j] ? r.d[j] : '–'; });
      if (KNL) Dh.forEach(function (k, j) { if (k !== 'İşlem' && k !== 'Ölçü' && (V[k] == null || V[k] === '–')) V[k] = r.d && r.d[j] ? r.d[j] : '–'; });
      r.V = V; r.v = kol.map(function (k) { return V[k]; }); r.grp = r.isl;
    });
    if (DIS && kol[0] === 'P' && Dh.indexOf('Ölçü') >= 0) { var jO = Dh.indexOf('Ölçü'); if (rows.some(function (r) { return r.d && r.d[jO] && sk0(r.d[jO]) !== sk0(r.V.P); })) { rows.forEach(function (r) { r.V['Ölçü'] = r.d && r.d[jO] ? r.d[jO] : '–'; }); kol = ['Ölçü'].concat(kol); } }
    if (DIS) { kol = kol.filter(function (k) { return rows.some(function (r) { return r.V[k] != null && r.V[k] !== '–'; }) && !((k === 'Boru ölçüsü' || k === 'Adım aralığı') && rows.every(function (r) { return String(r.V['Ölçü'] || '').indexOf(r.V[k]) >= 0; })); }); rows.forEach(function (r) { r.v = kol.map(function (k) { return r.V[k]; }); }); }
    /* yuvarlak uç (RCMT/RCMX): köşe radyüsü kolonu yok */
    if (N.f.charAt(0) === 'R') { kol = kol.filter(function (k) { return k !== 'r'; }); rows.forEach(function (r) { r.v = kol.map(function (k) { return r.V[k]; }); }); }
    /* udata 'x': listede gösterilmeyecek kolonlar (ör. Uç vidası, Anahtar — sekmede kalır) */
    var XK = (EK.x || []).concat(HOL ? ['Uç vidası', 'Anahtar'] : []); /* standart: tutucu listelerinde vida/anahtar yok (sekmede var) */ if (XK.length) { kol = kol.filter(function (k) { return XK.indexOf(k) < 0; }); rows.forEach(function (r) { r.v = kol.map(function (k) { return r.V[k]; }); }); }
    var IO = []; if (olc) { var io2 = Dh.indexOf('İşlem'); [].forEach.call(olc.querySelectorAll('tr'), function (tr, i) { if (!i || io2 < 0) return; var t2 = tr.children[io2] ? tr.children[io2].textContent.trim() : ''; if (t2 && IO.indexOf(t2) < 0) IO.push(t2); }); }
    function islSira(t) { t = String(t).toLocaleLowerCase('tr-TR'); return /ağır|kaba/.test(t) ? 0 : /genel|orta|yarı/.test(t) ? 1 : /finiş|ince/.test(t) ? 2 : 3; }
    ISL.sort(function (a, b) { return (islSira(a) - islSira(b)) || (IO.indexOf(a) - IO.indexOf(b)); });
    rows.sort(function (a, b) { return (ISL.indexOf(a.isl) - ISL.indexOf(b.isl)) || (DIS ? sk0(a.V.P && a.V.P !== '–' ? a.V.P : a.olcu) - sk0(b.V.P && b.V.P !== '–' ? b.V.P : b.olcu) || String(a.olcu).localeCompare(String(b.olcu), 'tr', { numeric: true }) : String(a.olcu).localeCompare(String(b.olcu), 'tr', { numeric: true })); });
    /* metinler */
    var kal = String(genR['Kalite'] || ''); var kalKod = (kal.match(/^([A-Z0-9]+)/) || [])[1] || '';
    /* ölçüye göre farklı kalite: "16 06: KC25 – ...\n20 06: KC30 – ..." */
    var kalCok = kal.split(/\n/).map(function (x) { return x.trim(); }).filter(function (x) { return /^\d\d\s?[0-9T]\d?\s*:/.test(x); });
    if (kalCok.length > 1) kalKod = kalCok.map(function (x) { return (x.replace(/^[^:]*:\s*/, '').match(/^([A-Z0-9]+)/) || [])[1] || ''; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(' / ');
    var kalKisa = kalCok.length > 1 ? kalCok.map(function (x) { return x.split(';')[0].replace(/\s*\([^)]*\)/g, '').replace(/\s+[–-]\s+/, ' ').trim(); }).join('; ') : kal.split(';')[0].replace(/\s*\([^)]*\)/g, '').replace(/\s+[–-]\s+/, ' ').trim();
    var form = String(genR['Form'] || ''); var formAc = form.replace(/^[A-Z]{4}\s*[–-]\s*/, '').trim();
    var KOSE = { C: '80°', D: '55°', W: '80°', T: '60°', S: '90°', V: '35°', K: '55°' }, BOS = { N: '0°', A: '3°', B: '5°', C: '7°', P: '11°', D: '15°', E: '20°' };
    var ka = (formAc.match(/^(\d+(?:[,.]\d+)?°)/) || [])[1] || KOSE[N.f.charAt(0)] || '', ba = BOS[N.f.charAt(1)] || '';
    if ((ka || ba) && N.f.charAt(0) !== 'R') { var kal2 = formAc.replace(/^\d+(?:[,.]\d+)?°\s*/, '').replace(/^(negatif|pozitif)\s*,?\s*/i, '').trim(); formAc = [ka ? ka + ' köşe açısı' : '', ba ? ba + ' boşluk açısı' : ''].filter(Boolean).join(' · ') + (kal2 ? ', ' + kal2 : ''); }
    var islAd = ISL.map(function (x) { return x.toLocaleLowerCase('tr-TR'); });
    var islMetin = islAd.length > 1 ? islAd.slice(0, -1).join(', ') + ' ve ' + islAd[islAd.length - 1] : (islAd[0] || '');
    var ac = (formAc ? formAc.charAt(0).toLocaleUpperCase('tr-TR') + formAc.slice(1) + ' ' : '') + N.f + ' ' + N.tip.toLocaleLowerCase('tr-TR') + '.' + (kalKisa ? ' ' + kalKisa + (islMetin ? '; ' + islMetin + ' tornalama için.' : '.') : '');
    if (ac.length > 165 && kalCok.length < 2) ac = ac.replace(/;[^;]*$/, '.');
    if (DIS) { kalKod = (kal.match(/\b[A-Z]{2}\d{2,3}[A-Z]?\b/g) || []).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(' / '); var fd = String(genR['Form'] || '').replace(/^\S+\s*[–-]\s*/, '').trim(), pr0 = String(genR['Profil'] || '').trim(); ac = (fd ? fd.charAt(0).toLocaleUpperCase('tr-TR') + fd.slice(1) + '. ' : '') + (pr0 ? pr0 + '.' : ''); }
    if (FRZ) { var fa1 = String(genR['Form'] || '').replace(/^[A-Z]{4}\s*[–-]\s*/, '').trim(); ac = (fa1 ? fa1.charAt(0).toLocaleUpperCase('tr-TR') + fa1.slice(1) + '. ' : '') + (kalKisa ? kalKisa + '.' : ''); }
    if (KNL) { var fa0 = String(genR['Form'] || '').replace(/^[A-Z]{4}\s*[–-]\s*/, '').trim(); ac = (fa0 ? fa0.charAt(0).toLocaleUpperCase('tr-TR') + fa0.slice(1) + '. ' : '') + (kalKisa ? kalKisa + '.' : ''); }
    var tkKod = ISL.map(function (x) { return TK[nk(x)] || ''; }).filter(Boolean);
    var bagAlt = tkKod.length ? tkKod.join(' / ') + ' talaş kırıcı' : '';
    var malz = genR['Malzeme'] || (N.mat + (N.iso ? ' (ISO ' + N.iso + ')' : ''));
    /* başka seçenekler */
    var L2 = (window.KUD_L || []).map(function (u) { var n = coz(u[0]); n.id = u[2]; n.u = '/' + u[1]; n.ad = u[0]; return n; }).filter(function (x) { return x.torna && x.id !== m.productId; });
    var MS = ['Çelik', 'Paslanmaz', 'Döküm', 'Süper Alaşım', 'Sertleştirilmiş Çelik'];
    var bm = MS.map(function (mt) { if (mt === N.mat) return null; var f = L2.filter(function (x) { return x.f === N.f && x.mat === mt && !x.agir; })[0]; return f ? [mt === 'Sertleştirilmiş Çelik' ? 'Sertleştirilmiş' : mt, f.u] : null; }).filter(Boolean);
    var bf = (N.f.charAt(0) === 'R' ? FSIRA.filter(function (x) { return x.charAt(0) === 'R'; }).concat(FSIRA.filter(function (x) { return x.charAt(0) !== 'R'; })) : FSIRA).map(function (fm) { if (fm === N.f) return null; var f = L2.filter(function (x) { return x.f === fm && x.mat === N.mat && !x.agir; })[0]; return f ? [fm, f.u] : null; }).filter(Boolean).slice(0, 7);
    var ag = L2.filter(function (x) { return x.agir && x.mat === N.mat && x.f.charAt(0) === N.f.charAt(0) && !N.agir; })[0];
    var ISOL = [['P', 'Çelik'], ['M', 'Paslanmaz'], ['K', 'Döküm'], ['S', 'Süper Alaşım'], ['H', 'Sertleştirilmiş Çelik']].map(function (z) { var cur = z[1] === N.mat; var f = cur ? null : L2.filter(function (x) { return x.f === N.f && x.mat === z[1] && !x.agir; })[0]; return { iso: z[0], ad: z[1] === 'Sertleştirilmiş Çelik' ? 'Sertleştirilmiş' : z[1], cur: cur, u: f ? f.u : '' }; });
    ISOL = ISOL.filter(function (z) { return !z.cur; }); var isoVar = ISOL.some(function (z) { return z.u; });
    var satir = []; if (isoVar) satir.push(['Malzeme seç:', ISOL, 'iso']); if (bf.length) satir.push(['Farklı uç formu:', bf]); if (ag) satir.push(['Ağır kaba işleme:', [[ag.f + ' ' + ag.mat, ag.u]]]);
    if (DIS) { satir = []; var KL1 = window.KUD_L || [], kisaAd = function (u) { return u[0].replace(/\s*(Çelik|Paslanmaz|Süper|–).*$/, '').trim(); };
      var bz = (N.f.match(/(\d\d)/) || [])[1] || '', ei = DK ? (/^SE/.test(N.f) ? 'E' : 'I') : (N.f.match(/^\d\d([EI])/) || [])[1] || '';
      var DKU = [[/^KTTR\b/, ['TT32', 'TTX32']], [/^KTKF 12\b/, ['TKFT12']], [/^PCHR\b/, ['PEN24']], [/^SIGER\b/, ['GE-B']], [/^SNR 06/, ['06IR', '08IR']], [/^SER 11\b/, ['11ER']], [/^SVER 16\b/, ['16VER']], [/^SVER 22\b/, ['22VER']], [/^MTHR\b/, ['MTT43']]];
      var dkm = DK ? DKU.filter(function (x) { return x[0].test(me[2]); })[0] : null, dkr = DK ? null : DKU.filter(function (x) { return x[1].some(function (p) { return me[2].indexOf(p + ' ') === 0; }); })[0];
      if (HKN) { var gu = (String(genR['Uyumlu uç'] || '').match(/^[A-Z]+\d*/) || [])[0] || ''; var UK = gu ? KL1.filter(function (u) { return /Kanal Ucu/i.test(u[0]) && u[0].indexOf(gu) === 0; }).map(function (u) { return [kisaAd(u), '/' + u[1]]; }) : []; if (UK.length) satir.push(['Uyumlu kanal uçları:', UK]); }
      else if (DK && dkm) { var UU2 = KL1.filter(function (u) { return /Diş Ucu/i.test(u[0]) && dkm[1].some(function (p) { return u[0].indexOf(p + ' ') === 0; }); }).map(function (u) { return [kisaAd(u), '/' + u[1]]; }); if (UU2.length) satir.push(['Uyumlu diş uçları:', UU2]); }
      else if (DK) { var UU = KL1.filter(function (u) { return /Diş Ucu/i.test(u[0]) && u[0].indexOf(bz + ei + 'R') === 0; }).map(function (u) { return [kisaAd(u), '/' + u[1]]; }); if (UU.length) satir.push(['Uyumlu diş uçları:', UU]); }
      else { var KK = KL1.filter(function (u) { return dkr ? (/Diş (Kater|Barası)/i.test(u[0]) && dkr[0].test(u[0])) : (/Diş Kater/i.test(u[0]) && bz && u[0].indexOf((ei === 'E' ? 'SER ' : 'SNR ') + bz) === 0); }).map(function (u) { return [kisaAd(u), '/' + u[1]]; }); if (KK.length) satir.push(['Uygun kater:', KK]);
        var prf = function (nm) { return String(nm).replace(/^\d\d[EI][RL]\s*/, '').replace(/\s*(Dış|İç)\s+Diş Ucu.*$/i, '').replace(/^A(\d\d)\b/, '$1°').trim(); }, kod = function (nm) { return (String(nm).match(/^(\d\d[EI][RL])\b/) || [])[1] || ''; };
        var tx0 = /TX$/.test(me[2]), myP = prf(me[2]), myK = kod(me[2]), DU = KL1.filter(function (u) { return u[2] !== m.productId && /Diş Ucu/i.test(u[0]) && /TX$/.test(u[0]) === tx0 && kod(u[0]); });
        var AP = DU.filter(function (u) { return prf(u[0]) === myP; }).map(function (u) { return [kod(u[0]) + (/İç/.test(u[0]) ? ' iç' : ' dış'), '/' + u[1]]; }); if (AP.length) satir.push(['Aynı profil:', AP]);
        var DP = DU.filter(function (u) { return kod(u[0]) === myK && prf(u[0]) !== myP; }).map(function (u) { return [prf(u[0]), '/' + u[1]]; }); if (DP.length) satir.push(['Diğer profiller:', DP]); } }
    var FAM = /Diş Frezesi/.test(me[2]) ? (/^SR /.test(me[2]) ? "SR" : /^RT(MN?C)?\b/.test(me[2]) ? "RT" : /^(SMT )?UI\b/.test(me[2]) ? "UI" : /^(DV|SMT V)\b/.test(me[2]) ? "DV" : "") : ""; if (DIS && FAM) { satir = []; var famOf = function (nm) { return /^SR /.test(nm) ? "SR" : /^RT(MN?C)?\b/.test(nm) ? "RT" : /^(SMT )?UI\b/.test(nm) ? "UI" : /^(DV|SMT V)\b/.test(nm) ? "DV" : ""; }; var SRP = (window.KUD_P || []).filter(function (u) { return u[0] !== m.productId && /Diş Frezesi/.test(u[2]) && famOf(u[2]) === FAM; }); var UC = SRP.filter(function (u) { return /Ucu/.test(u[2]); }).map(function (u) { return [u[2].replace(/^(SR|RT|UI|DV)\s+/, "").replace(/\s*Diş Frezesi Ucu.*$/, "").trim(), "/" + u[1]]; }), GV = SRP.filter(function (u) { return /Gövdesi|Başlığı/.test(u[2]); }).map(function (u) { return [u[2].replace(/^SR\s+/, "").replace(/^SMT UI\s+/, "").replace(/\s*Diş Frezesi Başlığı/, " Başlık").replace(/\s*Diş Frezesi Gövdesi/, "").replace(/\s*–\s*TX$/, "").replace(/\s*\(Malafa Bağlantılı\)/, " (malafa)").trim(), "/" + u[1]]; }); if (DK) { if (UC.length) satir.push(["Uyumlu uçlar:", UC]); } else { if (GV.length) satir.push(["Uyumlu gövdeler:", GV]); if (UC.length) satir.push(["Diğer profiller:", UC]); } }
    if (FRZ) { satir = []; var KF0 = (window.KUD_L || []).filter(function (u) { return u[2] !== m.productId && /Freze Ucu/i.test(u[0]); }).map(function (u) { return [u[0].replace(/\s*(Yüksek İlerleme|Kopya|Tarama)?\s*Freze Ucu.*$/i, '').trim(), '/' + u[1]]; }); if (KF0.length) satir.push(['Diğer freze uçları:', KF0]); }
    if (SH) { satir = []; var shOf = function (nm) { return /\bPCD\b/.test(nm) ? 'PCD' : /Solid CBN/i.test(nm) ? 'Solid CBN' : /\bCBN\b/.test(nm) ? 'CBN' : ''; }; var SL = (window.KUD_P || []).filter(function (u) { return u[0] !== m.productId && shOf(u[2]); }).map(function (u) { var z = shOf(u[2]); return [u[2].split(' ')[0] + ' ' + z, '/' + u[1], z.replace('Solid ', '')]; }); var g1 = SH.replace('Solid ', ''), A1 = SL.filter(function (x) { return x[2] === g1; }), A2 = SL.filter(function (x) { return x[2] !== g1; }); if (A1.length) satir.push(['Diğer ' + g1 + ' uçlar:', A1.map(function (x) { return [x[0], x[1]]; })]); if (A2.length) satir.push([(g1 === 'CBN' ? 'PCD' : 'CBN') + ' uçlar:', A2.map(function (x) { return [x[0], x[1]]; })]); }
    if (KNL) { satir = []; var KL0 = (window.KUD_L || []).filter(function (u) { return u[2] !== m.productId && /Kanal Ucu/i.test(u[0]); }).map(function (u) { return [u[0].replace(/\s*Kanal Ucu\s*/i, ' ').replace(/\s+/g, ' ').trim(), '/' + u[1]]; }); if (KL0.length) satir.push(['Diğer kanal uçları:', KL0]); }
    /* resimler */
    var resimler = (m.productImages || []).map(function (i) { var s = ''; for (var k in i) if (typeof i[k] === 'string' && /\.(jpg|png|webp)$/i.test(i[k])) { s = i[k]; break; } return s.split('/').pop(); }).filter(Boolean);
    var czAd = me[3]; var CZ = czAd ? IMG + czAd : '';
    var EXT = String(me[4] || '').split(',').map(Number); if (EXT.length < 5) EXT = [0, 0, 1200, 1200, 1200];
    var yazi = {}; String(me[5] || '').split(';').forEach(function (s) { var a2 = s.split(':'); if (a2.length < 2) return; var b2 = a2[1].split(',').map(Number); yazi[a2[0]] = { x: b2[0], y: b2[1], v: b2[2] === 1, w: b2[3] || 14, h: b2[4] || 20 }; });
    var LJ = { IC: 'Yazılı daire çapı', s: 'Uç kalınlığı', r: 'Köşe radyüsü', L: 'Kesme kenarı boyu', 'Ød': 'Delik çapı', ap: 'Talaş derinliği (mm)', fn: 'İlerleme (mm/dev)' };
    if (N.f.charAt(0) === 'R') LJ.IC = 'Uç çapı';
    LJ.b = 'Kanal genişliği'; LJ.l = 'Uç boyu'; if (DIS) { LJ.P = 'Diş adımı'; LJ.d = 'Delik çapı'; LJ.T = 'Uç kalınlığı'; LJ.L = 'Kesme kenarı boyu'; }
    if (FRZ) { delete LJ.b; LJ.W = 'Uç genişliği'; LJ.bs = 'Silici kenar boyu'; LJ['α'] = 'Boşluk açısı'; }
    if (DK) { LJ = { h: 'Sap yüksekliği', b: 'Sap genişliği', H: 'Kesme yüksekliği', F: 'Fonksiyonel genişlik', L: 'Toplam boy', L1: 'Baş boyu', d: 'Bara çapı', D: 'Bara çapı', Dmin: 'En küçük delik çapı' }; if (HKN) LJ.T = 'Kanal derinliği'; }
    var KISA = { IC: N.f.charAt(0) === 'R' ? 'Uç çapı' : 'Yazılı daire', s: 'Kalınlık', r: 'Köşe radyüsü', L: 'Kesme kenarı', 'Ød': 'Delik', b: 'Kanal genişliği', l: 'Uç boyu', P: 'Diş adımı', d: 'Delik' };
    if (DIS) { KISA.T = 'Kalınlık'; }
    if (DK) KISA = LJ;
    /* udata 'lj': karta özel lejant adları (ör. freze gövdesi: D sap çapı) */
    if (EK.lj) Object.keys(EK.lj).forEach(function (q) { LJ[q] = EK.lj[q]; KISA[q] = EK.lj[q]; });
    var lejant = kol.filter(function (k) { return LJ[k]; }).map(function (k) { return [k, LJ[k]]; });
    var fiy = rows.filter(function (r) { return r.fiyat > 0; }).map(function (r) { return r.fiyat * KUT; });
    var S = { f: 'all', rows: rows, sel: -1 };
    var FL = [['all', 'Tümü']].concat(ISL.length > 1 ? ISL.map(function (g) { var c = TK[nk(g)]; return [g, g + (c ? ' · ' + c : '')]; }) : []);
    function ok(r) { return S.f === 'all' || r.grp === S.f; }

    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var root = document.createElement('div'); root.id = 'kpd';
    var bar = document.createElement('div'); bar.id = 'kpd-bar'; document.body.appendChild(bar);
    var UCL = rows.reduce(function (m, r) { return Math.max(m, String((r.V || {})['Uç'] || '').length); }, 0);
    var GW = { 'Uç': UCL > 14 ? 'minmax(170px,2.4fr)' : 'minmax(84px,.9fr)', 'Uç vidası': 'minmax(110px,1.2fr)', 'Anahtar': 'minmax(62px,.6fr)', 'Gövde': 'minmax(88px,.9fr)', 'Tip': 'minmax(104px,1fr)', 'Altlık': 'minmax(64px,.8fr)', 'Boru ölçüsü': 'minmax(104px,1fr)', 'Adım aralığı': 'minmax(84px,.9fr)', P: DIS ? 'minmax(84px,.9fr)' : '', h: DIS ? 'minmax(84px,.9fr)' : '', 'İşlem': 'minmax(84px,.9fr)', 'Ölçü': HOL ? 'minmax(118px,1fr)' : 'minmax(96px,1fr)', ap: 'minmax(68px,.7fr)', fn: 'minmax(68px,.7fr)' };
    /* Tip kolonu varsa Ölçü'deki tip eki (· preslenmiş) listede tekrar yazılmaz */ if (DIS && !DK && kol.indexOf('Tip') >= 0 && kol.indexOf('Ölçü') >= 0) { var jOl = kol.indexOf('Ölçü'); rows.forEach(function (r) { if (r.v[jOl] != null) r.v[jOl] = String(r.v[jOl]).replace(/\s*·\s*(preslenmiş|taşlanmış)\s*$/i, ''); }); }
    /* içerik genişliği: uç ve tutucu listelerinde Ölçü/Kod/Tip/İşlem satırı iki sıraya taşmasın */ if (DIS) { try { var cxw = document.createElement('canvas').getContext('2d'); cxw.font = '700 13.5px Inter,system-ui,sans-serif'; ['Ölçü', 'Kod', 'Tip', 'İşlem', 'Uç'].forEach(function (k) { var j = kol.indexOf(k); if (j < 0) return; var mx = 0; rows.forEach(function (r) { var w = cxw.measureText(String(r.v[j] == null ? '' : r.v[j])).width; if (w > mx) mx = w; }); mx = Math.ceil(mx) + 6; if (mx > (k === 'Uç' ? 320 : 260)) return; var cur = GW[k] || 'minmax(36px,.4fr)', mm = /minmax\((\d+)px,([^)]+)\)/.exec(cur); if (mm && +mm[1] >= mx) return; GW[k] = 'minmax(' + mx + 'px,' + (mm ? mm[2] : '1fr') + ')'; }); } catch (e) { } }
    var KCb = kol.map(function (k) { return GW[k] || (/^fn /.test(k) ? 'minmax(78px,.8fr)' : '') || 'minmax(36px,.4fr)'; }).join(' '), KCN = KCb + ' minmax(106px,.9fr) minmax(104px,.9fr) 208px', KCC = KCb + ' minmax(98px,.8fr) minmax(96px,.8fr) 176px';
    root.style.setProperty('--kc', KCN);
    var kh = KH; if ((FRZ || SH || (DIS && /–\s*TX$/.test(me[2]))) && me[4] && EXT.length >= 5) kh = Math.max(30, Math.min(105, Math.round((EXT[3] - EXT[1] + 28) / (EXT[2] - EXT[0] + 28) * 100))); /* yeni gruplar: alan yüksekliği çizim oranına göre */
    var etiket = 'KALDOR' + (kalKod ? ' · ' + kalKod : ''), baslik = DIS ? String(m.productName).replace(/\s+(Çelik|Paslanmaz|Süper Alaşım|Döküm)\b.*$/, '').replace(/\s*–\s*TX$/, '').trim() + (N.mat ? ' · ' + N.mat : '') : N.f + (SH ? ' ' + SH : '') + ' ' + N.tip + ' · ' + (N.mat || '');
    var ic = ISOC[N.iso] || ['#14284B', '#fff'];
    function ikiSatir(x) { var t = String(x || '').replace(/\s*\*\s*$/, '').trim(), mm = t.match(/^([^(]+?)\s*\(([^)]+)\)$/); return mm ? esc(mm[1]) + '<small class="s2">' + esc(mm[2]) + '</small>' : esc(t || '–'); }

    function hero() {
      var th = resimler.map(function (r, i) { return '<button type="button" class="' + (i ? '' : 'on') + '" data-im="' + i + '" aria-label="Resim ' + (i + 1) + '"><img src="' + IMG + r + '" alt=""' + (i ? ' style="padding:4px"' : '') + '></button>'; }).join('');
      var bs = satir.map(function (s) { if (s[2] === 'iso') return '<div class="ln"><span>' + esc(s[0]) + '</span><div class="lk">' + s[1].map(function (z) { var t = z.iso + ' · ' + z.ad; return z.cur ? '<b class="icur">' + esc(t) + ' ✓</b>' : z.u ? '<a href="' + z.u + '">' + esc(t) + ' →</a>' : '<span class="ioff">' + esc(t) + '</span>'; }).join('') + '</div></div>'; return '<div class="ln"><span>' + esc(s[0]) + '</span><div class="lk">' + s[1].map(function (l) { return '<a href="' + l[1] + '">' + esc(l[0]) + ' →</a>'; }).join('') + '</div></div>'; }).join('');
      var ara = fiy.length ? eur(Math.min.apply(0, fiy)) + (Math.max.apply(0, fiy) > Math.min.apply(0, fiy) ? '’dan başlayan fiyatlar' : '') : '';
      return '<div class="h"><div class="g"><div class="th">' + th + '</div>' +
        '<div class="big"><img id="kpd-big" src="' + IMG + resimler[0] + '" alt="' + esc(baslik) + '"></div></div>' +
        '<div class="r"><div><div class="et">' + esc(etiket) + '</div><h1 class="t">' + esc(baslik) + '</h1></div>' +
        '<p class="d">' + esc(ac) + '</p>' +
        '<div class="bt"><div class="inf">' + (ara ? '<span><b>' + ara + '</b></span><i>·</i>' : '') + (KUT > 1 ? '<span>' + KUT + '’lu kutu</span><i>·</i>' : '') + '<span><b>KDV hariç</b></span><i>·</i><a class="by" href="/UyeGiris">Bayi fiyatı için giriş yapın →</a></div><div class="bb"><a class="pr" href="#kpd-liste">Ölçü seç ↓</a><a class="wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, ' + m.productName + ' hakkında bilgi almak istiyorum. ' + location.href) + '">WhatsApp</a></div></div>' +
        (bs ? '<div class="mid"><div class="bs"><div class="k">BAŞKA SEÇENEKLER</div>' + bs + '</div></div>' : '<div class="mid"><div class="bs" style="visibility:hidden;height:0;padding:0;border:0"></div></div>') + '</div></div>';
    }
    function hucre(k, x, r) {
      if (k === 'İşlem') { var c = TK[nk(x)]; return '<b>' + esc(x) + (c ? '<small class="s2">' + esc(c) + '</small>' : '') + '</b>'; }
      if (k === 'P' && DIS) return '<span><b style="color:#14284B">' + esc(x) + ' mm</b></span>';
      if (k === 'Ölçü') return '<span><b style="color:#14284B">' + esc(x) + '</b></span>';
      if (k === 'ap' || k === 'fn' || /^fn /.test(k)) return '<span>' + ikiSatir(x) + '</span>';
      return '<span>' + esc(x) + '</span>';
    }
    function liste() {
      var h = '<div class="lw" id="kpd-liste"><div class="ls"><div class="sh"><div class="lh"><h2>Ölçü seç (mm)</h2><div class="fl">' +
        (FL.length > 2 ? FL.map(function (f) { return '<button type="button" data-f="' + esc(f[0]) + '" class="' + (S.f === f[0] ? 'on' : '') + '">' + esc(f[1]) + '</button>'; }).join('') : '') + '</div></div>' +
        '<div class="rw hd">' + kol.map(function (k, j) { var HD = DK ? (S.rows.some(function (r) { return /[A-Z]{2,}\d/.test(r.olcu); }) ? { 'Ölçü': 'Kod' } : {}) : (FAM === 'DV' ? { P: 'Adım P', n: 'Paso' } : { P: 'Adım P', h: 'Diş derinliği', n: 'Paso' }); return '<span' + (DIS && j ? ' class="c"' : '') + '>' + esc(HD[k] || k) + '</span>'; }).join('') + '<span>Teslim</span><span>' + (KUT > 1 ? 'Kutu fiyatı' : 'Fiyat') + '</span><span>Kutu · sepet</span></div></div><div class="tw"><div class="tb">';
      var sonG = null;
      S.rows.forEach(function (r, i) {
        if (!ok(r)) return;
        if (r.isl && r.isl !== sonG) { sonG = r.isl; var gc = TK[nk(r.isl)]; h += '<div class="grh">' + esc(r.isl) + (gc ? ' <span>· ' + esc(gc) + ' talaş kırıcı</span>' : '') + '</div>'; }
        var q = '<div class="qt"><button type="button" data-q="-1" data-i="' + i + '" aria-label="Azalt">−</button><span>' + r.kutu + (KUT > 1 ? ' kutu' : '') + '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="Artır">+</button></div>';
        var act = r.fiyat > 0 ? (r.sepette ? '<span class="ok">Sepette ✓</span>' : '<button type="button" class="b1" data-add="' + i + '">Sepete ekle</button>')
          : '<button type="button" class="b2' + (r.teklif ? ' on' : '') + '" data-tk="' + i + '">' + (r.teklif ? 'Listede ✓' : 'Teklif iste') + '</button>';
        h += '<div class="rw' + (i === S.sel ? ' sec' : '') + '" data-r="' + i + '">' + kol.map(function (k, j) { var hc = hucre(k, r.v[j], r); return DIS && j ? hc.replace(/^<span/, '<span class="c"') : hc; }).join('') +
          (r.fiyat > 0 ? '<span class="tl">' + (r.gun && r.gun <= 15 ? 'En geç ' + r.gun + ' gün' : 'Sorunuz') + '</span><span><b style="color:#14284B">' + eur(r.fiyat * KUT) + '</b>' + '</span>' : '<span style="color:#5B6675">Sorunuz</span><span style="font-weight:600;color:#5B6675">Fiyat sorunuz</span>') +
          '<div class="ac">' + q + act + '</div></div>';
      });
      var nt = S.rows.filter(function (r) { return r.teklif; }).length;
      h += '</div></div><div class="nt" style="padding:10px 16px">' + (KUT > 1 ? 'Satış birimi ' + KUT + '’lu kutu · ' : '') + (DK ? 'Ölçüler mm' : DIS ? (kol.indexOf('h') >= 0 && FAM !== 'DV' ? 'Diş derinliği: dişin toplam derinliği (mm) · Paso: dişi bu derinliğe indirmek için önerilen geçiş sayısı; her pasoda uç biraz daha dalar, son ince paso diş yüzeyini temizler' : 'Ölçüler mm') : KNL ? 'fn: uygulanabilir ilerleme aralığı (mm/dev)' : 'ap / fn: üstte önerilen başlangıç değeri, altta uygulanabilir aralık') + (S.rows.some(function (r) { return ok(r) && /^[\d,]+\s*–\s*[\d,]+$/.test(String(r.V.ap || '').trim()); }) ? ' · Yalnız aralık verilen ölçüler katalogda yok, en yakın katalog ölçüsüne göre' : '') + ' · TL karşılığı günün kuruyla, kesin tutar sepette</div><div class="ft"><span>Bayi misiniz? <a href="/UyeGiris">Giriş yapın, bayi fiyatlarını görün</a></span>' + (nt ? '<button type="button" data-wa="1">' + nt + ' ölçü için WhatsApp\'tan teklif iste</button>' : '') + '</div></div>' +
        '<aside class="sp' + (CZ ? '' : ' nocz') + '"><div class="sel" id="kpd-sel"></div><div class="k">TEKNİK RESİM</div>' + (czAd ? '<div class="czw crp" style="padding-top:' + kh + '%"><img id="kpd-cz" src="' + CZ + '" alt="Teknik resim" style="max-width:none">' +
        Object.keys(yazi).filter(function (k) { return kol.indexOf(k) >= 0; }).map(function (k) { var y = yazi[k]; return '<span class="ov' + (y.v ? ' v' : '') + '" data-ov="' + esc(k) + '"></span>'; }).join('') + '</div>' : '') +
        '<div class="lg1">' + lejant.filter(function (l) { return l[0] !== 'ap' && l[0] !== 'fn'; }).map(function (l) { return '<b>' + esc(l[0]) + '</b> ' + esc(KISA[l[0]] || l[1]).toLocaleLowerCase('tr-TR'); }).join(' · ') + '</div></aside></div>';
      return h;
    }
    function genel() {
      var g = genL.length ? '<div><h2>Genel özellikler</h2><table>' + genL.map(function (x) { return '<tr><th>' + esc(x[0]) + '</th><td>' + esc(x[1]).replace(/\n+/g, '<br>') + '</td></tr>'; }).join('') + '</table></div>' : '';
      var li = alan ? [].map.call(alan.querySelectorAll('li'), function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); }).filter(function (t) { return /talaş kırıcı:/i.test(t); }) : [];
      var vc = '', nt2 = ''; if (alan) [].forEach.call(alan.querySelectorAll('p'), function (p) { var t = p.textContent.replace(/\s+/g, ' ').trim(); if (/^Kesme hızı/i.test(t)) vc = t; else if (/^Değerler başlangıç/i.test(t)) nt2 = t; });
      var k = (li.length || vc) ? '<div class="kv"><h2>Kesme verileri ve talaş kırıcılar</h2>' + (vc ? '<p>' + esc(vc).replace(/^(Kesme hızı \(Vc\):)/, '<b>$1</b>') + '</p>' : '') + (li.length ? '<ul>' + li.map(function (t) { return '<li>' + esc(t).replace(/^([^:]+:)/, '<b>$1</b>') + '</li>'; }).join('') + '</ul>' : '') + (nt2 ? '<p class="nt2">' + esc(nt2) + '</p>' : '') + '</div>' : '';
      if ((KNL || DIS) && alan) { var ex = [].filter.call(alan.querySelectorAll('table'), function (t) { return t !== gen && t !== olc && !/Taksit/.test(t.textContent); }); if (ex.length) k += '<div class="kv"><h2>' + (DK ? 'Kod listesi' : 'Kesme verileri') + '</h2>' + ex.map(function (t) { return '<table>' + [].map.call(t.querySelectorAll('tr'), function (tr, i) { return '<tr>' + [].map.call(tr.children, function (c, j) { var tg = (!i || !j) ? 'th' : 'td'; return '<' + tg + ' style="width:auto">' + esc(c.textContent.trim()) + '</' + tg + '>'; }).join('') + '</tr>'; }).join('') + '</table>'; }).join('') + '</div>'; }
      return (g || k) ? '<div class="gz">' + g + k + '</div>' : '';
    }
    function cizBar() {
      var n = 0, t = 0, tt = 0; S.rows.forEach(function (r) { if (r.sepette) { n++; t += r.fiyat * KUT * r.kutu; tt += r.tlf * KUT * r.kutu; } });
      bar.style.display = n ? 'block' : 'none';
      bar.innerHTML = '<div class="in"><span>Sepette <b>' + n + ' ölçü</b> · <b>' + eur(t) + '</b> <span style="color:#C9D4E5">(≈ ' + tl(tt) + ') KDV hariç</span></span><a href="/checkout">Sepete git →</a></div>';
    }
    var kuy = document.querySelector('.ProductDetail .kuy');
    function yerles() {
      var box = root.querySelector('.czw'), im = document.getElementById('kpd-cz'); if (!box || !im) return;
      var W = box.clientWidth, Hh = box.clientHeight; if (!W || !Hh) return;
      var mg = 14, x0 = Math.max(0, EXT[0] - mg), y0 = Math.max(0, EXT[1] - mg), x1 = Math.min(1200, EXT[2] + mg), y1 = Math.min(EXT[4] || 1200, EXT[3] + mg);
      var sc = Math.min(W / (x1 - x0), Hh / (y1 - y0)), ox = (W - (x1 - x0) * sc) / 2 - x0 * sc, oy = (Hh - (y1 - y0) * sc) / 2 - y0 * sc;
      im.style.width = (1200 * sc) + 'px'; im.style.left = ox + 'px'; im.style.top = oy + 'px';
      [].forEach.call(box.querySelectorAll('.ov'), function (o) { var y = yazi[o.dataset.ov]; if (!y) return; o.style.left = (y.x * sc + ox) + 'px'; o.style.top = (y.y * sc + oy) + 'px';
        if (y.v) { o.style.minWidth = (y.h * sc + 3) + 'px'; o.style.minHeight = (y.w * sc + 2) + 'px'; } else { o.style.minWidth = (y.w * sc + 3) + 'px'; o.style.minHeight = (y.h * sc + 2) + 'px'; } });
    }
    function sigdir() {
      var box = root.querySelector('.czw'); if (!box) return; var B = box.getBoundingClientRect();
      var ov = [].filter.call(box.querySelectorAll('.ov'), function (o) { return o.style.display === 'block'; }); if (!ov.length) return;
      var f = 12.5;
      function uygula() { ov.forEach(function (o) { o.style.fontSize = f + 'px'; o.style.marginLeft = '0px'; o.style.marginTop = '0px'; }); }
      function cakisma() { var R = ov.map(function (o) { return o.getBoundingClientRect(); }); for (var i = 0; i < R.length; i++) for (var j = i + 1; j < R.length; j++) { if (R[i].left < R[j].right - 1 && R[j].left < R[i].right - 1 && R[i].top < R[j].bottom - 1 && R[j].top < R[i].bottom - 1) return true; } return false; }
      uygula(); while (f > 9 && cakisma()) { f -= 0.5; uygula(); }
      ov.forEach(function (o) { var r = o.getBoundingClientRect(), dx = 0, dy = 0; if (r.right > B.right - 2) dx = B.right - 2 - r.right; if (r.left + dx < B.left + 2) dx = B.left + 2 - r.left; if (r.bottom > B.bottom - 2) dy = B.bottom - 2 - r.bottom; if (r.top + dy < B.top + 2) dy = B.top + 2 - r.top; if (dx) o.style.marginLeft = dx + 'px'; if (dy) o.style.marginTop = dy + 'px'; });
    }
    function hiza() {
      var bs = root.querySelector('.bs'), ls = root.querySelector('.lw .ls'), sp = root.querySelector('.lw .sp'), d = root.querySelector('p.d'); if (!bs || !ls) return;
      var K = root.getBoundingClientRect(), gizli = sp && sp.classList.contains('nocz');
      /* geniş: panel 432 · dizüstü (1280–1600): panel 360 + sıkı tablo · dar: panel tablonun altına */
      /* v1.5: tablo sığmazsa sıradaki düzene geç (gen → cmp → alt) */
      var ady = []; if (!gizli && window.innerWidth > 1200 && K.width - PANEL - 20 >= 960) ady.push('gen'); if (!gizli && window.innerWidth > 1100 && K.width - 360 - 20 >= 880) ady.push('cmp'); ady.push('alt');
      var tw0 = root.querySelector('.lw .tw'), mod, P, yan, W;
      for (var ai = 0; ai < ady.length; ai++) {
        mod = ady[ai]; P = mod === 'cmp' ? 360 : PANEL;
        root.classList.toggle('cmp', mod === 'cmp'); root.style.setProperty('--kc', mod === 'cmp' ? KCC : KCN);
        yan = mod !== 'alt'; W = Math.round(K.width - P - 20);
        if (yan) { ls.style.flex = '0 0 ' + W + 'px'; if (sp) { sp.style.flex = '0 0 ' + P + 'px'; sp.style.maxWidth = P + 'px'; } } else { ls.style.flex = '1 1 100%'; if (sp) { sp.style.flex = '0 1 ' + PANEL + 'px'; sp.style.maxWidth = PANEL + 'px'; } }
        if (!tw0 || mod === 'alt' || tw0.scrollWidth <= tw0.clientWidth + 1) break;
      }
      if (sp) { var hd = root.querySelector('.lw .rw.hd'), se = sp.querySelector('.sel'); sp.style.marginTop = '0px'; sp.style.top = '';
        if (yan && hd) { var lt = ls.getBoundingClientRect().top, M = 0; /* v1.4: panel üstü = ölçü seç kartının üstü */ if (lt < 0 && hiza.M != null) M = hiza.M; else hiza.M = M; /* başlık yapışıkken ölçme */ sp.style.marginTop = M + 'px'; sp.style.top = Math.max(12, Math.min(M, window.innerHeight - sp.offsetHeight - 8)) + 'px'; } else sp.style.marginTop = ''; }
      var R = yan ? K.left + W : ls.getBoundingClientRect().right;
      var bw = Math.round(R - bs.getBoundingClientRect().left);
      if (bw >= 460) { bs.style.width = bw + 'px'; bs.style.maxWidth = 'none'; if (d) d.style.maxWidth = Math.round(R - d.getBoundingClientRect().left) + 'px'; } else { bs.style.width = ''; bs.style.maxWidth = ''; if (d) d.style.maxWidth = ''; }
      yerles();
    }
    function etiketle() { var ov = root.querySelectorAll('.sp .ov'); if (!ov.length) return; [].forEach.call(ov, function (o) { o.textContent = o.dataset.ov; o.style.display = 'block'; }); sigdir(); }
    function render() { root.innerHTML = hero() + liste() + '<div id="kpd-kuy" class="kuyw"></div>' + genel(); if (kuy) root.querySelector('#kpd-kuy').appendChild(kuy); cizBar(); hiza(); etiketle(); if (!(S.sel >= 0 && ok(S.rows[S.sel]))) { S.sel = S.rows.indexOf(S.rows.filter(ok)[0]); var w0 = root.querySelector('.rw[data-r="' + S.sel + '"]'); if (w0) w0.classList.add('sec'); } seciliGoster(); }
    function trs(v) { return v.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'; }
    function selHtml(r) {
      if (!(r.fiyat > 0)) return '<div class="pz"><div class="pl">SEÇİLİ ÜRÜN · ' + esc(N.f + ' ' + r.olcu) + '</div><div class="pb">Fiyat sorunuz</div></div>';
      var kt = r.tlf * KUT;
      var c = TK[nk(r.isl)];
      return '<div class="pz"><div class="pl">SEÇİLİ ÜRÜN · ' + esc(N.f + ' ' + r.olcu) + (r.isl ? ' · ' + esc(r.isl) + (c ? ' (' + esc(c) + ')' : '') : '') + '</div><div class="pm"><b>' + eur(r.fiyat * KUT) + '</b>' + (KUT > 1 ? '<i>/ ' + KUT + '’lu kutu</i>' : '') + '</div>' + (kt ? '<div class="pt">≈ ' + trs(kt) + ' <i>+ KDV</i></div>' : '') +
        (KUT > 1 ? '<div class="pk">adet ' + eur(r.fiyat) + (r.tlf ? ' ≈ ' + trs(r.tlf) : '') + '</div>' : '') + '</div>';
    }
    function goster(r) {
      var el = document.getElementById('kpd-sel'); if (!r || !el) return; var V = r.V;
      [].forEach.call(root.querySelectorAll('.sp .ov'), function (o) { var k = o.dataset.ov; if (V[k] != null && V[k] !== '–') { o.textContent = k + ' ' + V[k]; o.style.display = 'block'; } else o.style.display = 'none'; }); sigdir();
      el.innerHTML = selHtml(r);
    }
    function seciliGoster() { var r = S.rows[S.sel]; if (r && ok(r)) goster(r); }
    root.addEventListener('mouseover', function (e) { var w = e.target.closest && e.target.closest('.rw[data-r]'); if (w) goster(S.rows[+w.dataset.r]); });
    root.addEventListener('mouseleave', function (e) { if (e.target && e.target.classList && e.target.classList.contains('tb')) seciliGoster(); }, true);
    root.addEventListener('click', function (e) {
      var w = e.target.closest && e.target.closest('.rw[data-r]');
      if (w && !e.target.closest('button') && !e.target.closest('a')) { S.sel = +w.dataset.r; [].forEach.call(root.querySelectorAll('.rw.sec'), function (x) { x.classList.remove('sec'); }); w.classList.add('sec'); goster(S.rows[S.sel]); return; }
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.im != null && b.closest('.th')) { var i = +b.dataset.im; document.getElementById('kpd-big').src = IMG + resimler[i]; [].forEach.call(root.querySelectorAll('.th button'), function (x) { x.classList.toggle('on', x === b); }); return; }
      if (b.dataset.f) { S.f = b.dataset.f; render(); var lw = root.querySelector('.lw'); if (lw && lw.getBoundingClientRect().top < 0) window.scrollTo({ top: lw.getBoundingClientRect().top + window.pageYOffset - 12, behavior: 'smooth' }); return; }
      if (b.dataset.q) { var r = S.rows[+b.dataset.i]; r.kutu = Math.max(Math.ceil(r.mn / KUT) || 1, r.kutu + (+b.dataset.q)); render(); return; }
      if (b.dataset.tk) { var t = S.rows[+b.dataset.tk]; t.teklif = !t.teklif; render(); return; }
      if (b.dataset.add) {
        var a = S.rows[+b.dataset.add]; b.disabled = true; b.textContent = 'Ekleniyor…';
        try { window.sepeteEkle(a.id, a.kutu * KUT, 0, 0, 0, '', false, function () { }, undefined, true, undefined, m.productId); a.sepette = true; setTimeout(function () { try { window.refreshSepet && window.refreshSepet(); } catch (x) { } }, 800); }
        catch (x) { b.disabled = false; b.textContent = 'Sepete ekle'; alert('Sepete eklenemedi, lütfen tekrar deneyin.'); return; }
        render(); return;
      }
      if (b.dataset.wa) {
        var sec = S.rows.filter(function (r) { return r.teklif; }).map(function (r) { return '- ' + r.olcu + ' ' + r.isl + ' (' + r.kod + ') × ' + r.kutu * KUT + ' adet'; }).join('\n');
        window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, ' + m.productName + ' için fiyat teklifi istiyorum:\n' + sec + '\n' + location.href), '_blank');
      }
    });
    window.addEventListener('resize', hiza); root.addEventListener('load', function (e) { if (e.target && e.target.id === 'kpd-cz') { yerles(); etiketle(); seciliGoster(); } }, true);
    render();
    anchor.parentNode.insertBefore(root, anchor); hiza(); setTimeout(hiza, 250); setTimeout(hiza, 1200); window.addEventListener('load', hiza);
    if (!kuy) { var kn = 0, kt = setInterval(function () { var q = document.querySelector('.ProductDetail .kuy'); if (q) { kuy = q; var h2 = root.querySelector('#kpd-kuy'); if (h2) h2.appendChild(q); clearInterval(kt); } else if (++kn > 60) clearInterval(kt); }, 250); }
    anchor.style.display = 'none';
    var bz = document.getElementById('BenzerUrunDiv'); if (bz) { var w = document.createElement('div'); w.className = 'bz'; w.appendChild(bz); root.parentNode.insertBefore(w, root.nextSibling); }
  }
  function go() { try { build(); } catch (e) { window.__udErr = String(e && e.stack || e); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  var k = 0, t = setInterval(function () { go(); if (++k > 30 || document.getElementById('kpd')) clearInterval(t); }, 300);
})();
