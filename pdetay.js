/* KALDOR ürün detay v2 (parmak freze + karbür matkap + titanyum, 07.12.2026) — yalnız CFG'deki ürünlerde çalışır; Ticimax'in kendi bloğu gizli kalır (yedek) */
(function () {
  var BASE = ((document.currentScript && document.currentScript.src) || '').replace(/[^\/]*$/, '');
  var IMG = 'https://static.ticimax.cloud/75802/uploads/urunresimleri/buyuk/';
  var PFU = '/kaldor-pro-kati-karbur-parmak-freze-', CFU = '/kaldor-core-kati-karbur-parmak-freze-';
  /* Parmak freze (989–996): 4 ağız (çelik/paslanmaz/sert) ve 2 ağız (alüminyum) aileleri; ölçüler ürünlerin "Teknik ölçüler" tablosundan [L1, Sap D, L] */
  var O4 = { '010-050': [3, 4, 50], '015-050': [4, 4, 50], '020-050': [6, 4, 50], '025-050': [8, 4, 50], '030-050': [8, 4, 50], '035-050': [10, 4, 50], '040-050': [12, 4, 50], '050-050': [15, 6, 50], '060-050': [15, 6, 50], '070-060': [20, 8, 60], '080-060': [20, 8, 60], '100-075': [25, 10, 75], '120-075': [30, 12, 75], '140-080': [40, 14, 80], '140-100': [40, 14, 80], '160-100': [50, 16, 100], '180-100': [45, 18, 100], '200-100': [50, 20, 100] };
  var O2 = { '010-050': [3, 4, 50], '015-050': [4, 4, 50], '020-050': [6, 4, 50], '025-050': [8, 4, 50], '030-050': [8, 4, 50], '035-050': [10, 4, 50], '040-050': [12, 4, 50], '050-050': [15, 6, 50], '060-050': [15, 6, 50], '070-060': [20, 8, 60], '080-060': [20, 8, 60], '090-075': [25, 10, 75], '100-075': [25, 10, 75], '120-075': [30, 12, 75], '140-080': [40, 14, 80], '140-100': [40, 14, 80], '160-100': [45, 16, 100], '180-100': [45, 18, 100], '200-100': [50, 20, 100] };
  /* CORE (Jinoo Economy) kesim boyları teklifteki Description'dan: Ø6 18, Ø8 24, Ø10 30, Ø12 36, Ø16 45 (Ø4 12); diğer ölçüler PRO ile aynı */
  function core(o) { var c = {}; for (var k in o) c[k] = o[k].slice(); var L1 = { '040-050': 12, '060-050': 18, '080-060': 24, '100-075': 30, '120-075': 36, '160-100': 45 }; for (var k in L1) if (c[k]) c[k][0] = L1[k]; return c; }
  var O4C = core(O4), O2C = core(O2);
  var YZ = { d1: [0, 25, 'l'], d: [100, 25, 'r'], l1: [27, 64], l: [50, 85] };
  var MAT = {
    celik: { ad: 'Çelik', bas: 'Çelik', alt: '(ISO P)', iso: 'P', r: '#1E6CB5', y: '#fff', acik: 'Çelik işleme için' },
    paslanmaz: { ad: 'Paslanmaz çelik', bas: 'Paslanmaz', alt: '(ISO M)', iso: 'M', r: '#F2D500', y: '#0E1A2B', acik: 'Paslanmaz çelik işleme için' },
    'sert-celik': { ad: 'Sertleştirilmiş çelik', bas: 'Sert Çelik', alt: '(ISO H)', iso: 'H', r: '#67707B', y: '#fff', acik: 'Sertleştirilmiş çelik işleme için' },
    aluminyum: { ad: 'Alüminyum', bas: 'Alüminyum', alt: 've demir dışı metaller', iso: 'N', r: '#237A3B', y: '#fff', acik: 'Alüminyum ve demir dışı metaller için' },
    titanyum: { ad: 'Titanyum alaşımları', bas: 'Titanyum', alt: '(ISO S)', iso: 'S', r: '#E07B1A', y: '#fff', acik: 'Titanyum alaşımları işleme için' }
  };
  var DIGER = { celik: 'Çelik', paslanmaz: 'Paslanmaz', 'sert-celik': 'Sertleştirilmiş çelik', aluminyum: 'Alüminyum' };
  function pf(seri, mk, resim, cizim, ag) {
    var M = MAT[mk], al = mk === 'aluminyum', pro = seri === 'PRO', U = pro ? PFU : CFU, ti = mk === 'titanyum';
    var n = al ? 18 : 17, agiz = ag || (al ? 2 : 4);
    var dg = Object.keys(DIGER).filter(function (k) { return k !== mk; }).map(function (k) { return [DIGER[k], U + k]; });
    if (!ti) dg.push(['Titanyum', CFU + 'titanyum']);
    return {
      etiket: 'KALDOR ' + seri + ' · KARBÜR', baslik: 'Parmak Freze · ' + agiz + ' Ağız · ' + M.bas,
      iso: M.iso, isoRenk: M.r, isoYazi: M.y, mat: M.ad, matAlt: M.alt,
      aciklama: M.acik + ' ' + agiz + ' ağızlı karbür parmak freze. ' + (pro ? 'Avrupa karbüründen üretilir' : 'Genel işler için ekonomik seri') + (ti ? '; Ø6–Ø12 mm arasında 4 ölçü.' : '; Ø1–Ø20 mm arasında ' + n + ' ölçü.'),
      resim: resim, cizim: cizim, cizimNet: agiz === 2 ? 'pf-cizim-2agiz.png' : 'pf-cizim-4agiz.png',
      diger: dg,
      alt: ti ? ['Daha yüksek performans:', 'PRO serisi paslanmaz frezesi →', PFU + 'paslanmaz'] : pro ? ['Daha ekonomik:', 'Aynı ürünün CORE serisi →', CFU + mk] : ['Daha yüksek performans:', 'Aynı ürünün PRO serisi →', PFU + mk],
      tes: ti ? 'Siparişte teyit edilir' : undefined,
      yazi: YZ, olcu: pro ? (al ? O2 : O4) : (al ? O2C : O4C)
    };
  }
  /* Karbür matkap (Jinoo D21/D25/D26): ölçüler Jinoo kataloğu/teklif açıklamasından [L1 kanal boyu, Sap D, L] */
  var KO = { '040-3D': [24, 6, 66], '060-3D': [24, 6, 66], '080-3D': [34, 8, 79], '100-3D': [47, 10, 89], '120-3D': [55, 12, 102], '140-3D': [60, 14, 107],
    '040-5D': [36, 6, 74], '060-5D': [44, 6, 82], '080-5D': [53, 8, 91], '100-5D': [61, 10, 103], '120-5D': [71, 12, 118], '140-5D': [77, 14, 124] };
  function KU(mk, seri, ic) { return '/kaldor-' + (seri === 'PRO+' ? 'pro-plus' : 'pro') + '-karbur-matkap-' + mk + (ic ? '-ic-sogutmali' : ''); }
  function km(seri, mk, ic, resim, cap, ek, ti) {
    var M = MAT[mk], alts = [];
    if (mk === 'paslanmaz') alts.push(seri === 'PRO+' ? ['Daha ekonomik:', 'Aynı ölçülerin PRO serisi →', KU(mk, 'PRO', ic)] : ['Paslanmaza özel geometri:', 'Aynı ölçülerin PRO+ serisi →', KU(mk, 'PRO+', ic)]);
    if (mk !== 'aluminyum') alts.push(ic ? ['Dış soğutma için:', 'Aynı ürünün soğutmasız versiyonu →', KU(mk, seri, false)] : ['İçten soğutma için:', 'Aynı ürünün iç soğutmalı versiyonu →', KU(mk, seri, true)]);
    return {
      tip: 'km', etiket: 'KALDOR ' + seri + ' · KARBÜR', baslik: 'Karbür Matkap · ' + (ic ? 'İç Soğutmalı' : 'Soğutmasız') + ' · ' + M.bas,
      iso: M.iso, isoRenk: M.r, isoYazi: M.y, mat: M.ad, matAlt: M.alt + (ti ? ' · ayrıca titanyum (ISO S)' : ''),
      aciklama: (ti ? 'Paslanmaz çelik ve titanyum alaşımları işleme için' : M.acik) + ' ' + (ic ? 'iç soğutmalı' : 'dış soğutmalı') + ' karbür matkap. ' + ek + '; 140° uç açısı, DIN 6535 HA sap; ' + cap + ' mm çap, 3xD ve 5xD delme boyu.',
      resim: resim, cizimNet: 'km-cizim.png',
      diger: [['Çelik', 'celik'], ['Paslanmaz', 'paslanmaz'], ['Alüminyum', 'aluminyum']].filter(function (d) { return d[1] !== mk; }).map(function (d) { return [d[0], KU(d[1], 'PRO', false)]; }),
      alts: alts,
      yazi: YZ, olcu: KO, l1ad: 'Kanal boyu', tes: 'Siparişte teyit edilir', tt: 'Bu matkaba uygun tutucular',
      fl: [['all', 'Tümü'], ['3D', '3xD'], ['5D', '5xD'], ['a', 'Ø4–Ø8'], ['b', 'Ø10 ve üstü']]
    };
  }
  var C4 = 'kaldor-pro-kati-karbur-parmak-freze-ce-b-ac6b.jpg', C2 = 'kaldor-pro-kati-karbur-parmak-freze-al-4c932b.jpg';
  var CFG = {
    991: pf('PRO', 'celik', 'kaldor-pro-karbur-parmak-freze-celik--4d6e-.jpg', C4),
    993: pf('PRO', 'paslanmaz', 'kaldor-pro-karbur-parmak-freze-paslanm-c6-af4.jpg', C4),
    995: pf('PRO', 'sert-celik', 'kaldor-pro-karbur-parmak-freze-sert-ce-18c73f.jpg', C4),
    996: pf('PRO', 'aluminyum', 'kaldor-pro-karbur-parmak-freze-aluminy-bd548c.jpg', C2, 4),
    989: pf('CORE', 'celik', 'kaldor-core-karbur-parmak-freze-celik--a9ee8.jpg', C4),
    990: pf('CORE', 'paslanmaz', 'kaldor-core-karbur-parmak-freze-paslan-8b-877.jpg', C4),
    992: pf('CORE', 'sert-celik', 'kaldor-core-karbur-parmak-freze-sert-c-89e-4a.jpg', C4),
    994: pf('CORE', 'aluminyum', 'kaldor-core-karbur-parmak-freze-alumin-8569d9.jpg', C2, 3),
    1190: pf('CORE', 'titanyum', 'kaldor-core-karbur-parmak-freze-titany-080-42.jpg', C4),
    1183: km('PRO', 'celik', false, 'kaldor-pro-karbur-matkap-celik-b288c8.jpg', 'Ø4–Ø14', 'Kaplamalı'),
    1184: km('PRO', 'celik', true, 'kaldor-pro-karbur-matkap-celik-ic-sogu-d620a4.jpg', 'Ø6–Ø10', 'Kaplamalı'),
    1185: km('PRO', 'aluminyum', false, 'kaldor-pro-karbur-matkap-aluminyum-a9-962.jpg', 'Ø4–Ø10', 'Kaplamasız'),
    1186: km('PRO', 'paslanmaz', false, 'kaldor-pro-karbur-matkap-paslanmaz-1-01df.jpg', 'Ø4–Ø10', 'Genel amaçlı geometri, kaplamalı'),
    1187: km('PRO+', 'paslanmaz', false, 'kaldor-pro-karbur-matkap-paslanmaz-2-a034.jpg', 'Ø4–Ø10', 'Paslanmaza özel geometri, TiAlSiN kaplama', 1),
    1188: km('PRO', 'paslanmaz', true, 'kaldor-pro-karbur-matkap-paslanmaz-ic--94-48f.jpg', 'Ø6–Ø8', 'Genel amaçlı geometri, kaplamalı'),
    1189: km('PRO+', 'paslanmaz', true, 'kaldor-pro-karbur-matkap-paslanmaz-ic--e-bdef.jpg', 'Ø6–Ø8', 'Paslanmaza özel geometri, TiAlSiN kaplama', 1)
  };
  var WA = '905013335887';


  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function eur(v) { return v.toFixed(2).replace('.', ',') + ' €'; }
  function tl(v) { return Math.round(v).toLocaleString('tr-TR') + ' TL'; }

  var CSS = '#kpd{font-family:Inter,system-ui,sans-serif;color:#0E1A2B;margin:8px 0 28px}#kpd *{box-sizing:border-box}' +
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
    '#kpd .tw{overflow-x:auto}@media(max-width:999px){#kpd .tb{min-width:820px}}#kpd .rw{display:grid;grid-template-columns:.7fr .6fr .7fr .6fr 1.5fr 1.3fr 1fr 2.1fr;align-items:center;gap:8px;padding:7px 16px;font-size:13.5px;border-top:1px solid #EEF1F5}' +
    '#kpd .rw.hd{background:#14284B;color:#fff;font-size:12px;font-weight:700;padding:10px 16px;border:0}#kpd .sk{color:#5B6675;font-size:12.5px}#kpd small.tr{display:block;font-size:11.5px;color:#5B6675;font-weight:500}#kpd .tl{font-size:12.5px;font-weight:600;color:#8A5300}#kpd .tl:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#B86E00;margin-right:6px}' +
    '#kpd .ac{display:flex;align-items:center;gap:6px}#kpd .qt{display:flex;align-items:center;border:1px solid #D5DBE4;border-radius:6px;height:34px}#kpd .qt button{width:30px;height:32px;border:0;background:transparent;font-size:16px;cursor:pointer;color:#14284B}#kpd .qt span{min-width:28px;text-align:center;font-weight:700;font-size:13px}' +
    '#kpd .b1{height:34px;padding:0 12px;border:0;border-radius:6px;background:#14284B;color:#fff;font:700 12.5px Inter,sans-serif;cursor:pointer}#kpd .b2{height:34px;padding:0 12px;border:1px solid #C9D2DE;border-radius:6px;background:#fff;color:#14284B;font:700 12.5px Inter,sans-serif;cursor:pointer}#kpd .b2.on{border:2px solid #1F4E8C;background:#EAF1FA}#kpd .ok{height:34px;padding:0 10px;border-radius:6px;background:#E6F3EA;color:#1A6B3A;display:inline-flex;align-items:center;font-size:12.5px;font-weight:700}' +
    '#kpd .ft{padding:12px 16px;border-top:1px solid #E3E7EE;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:#F8FAFC;font-size:13.5px;color:#5B6675}#kpd .ft button{height:38px;padding:0 14px;border:0;border-radius:8px;background:#1A6B3A;color:#fff;font:700 13.5px Inter,sans-serif;cursor:pointer}' +
    '#kpd .tt{margin-top:24px}#kpd .tt h2{margin:0 0 6px;font-size:17px;font-weight:700}#kpd .tt .s{font-size:13.5px;color:#5B6675;margin-bottom:12px}#kpd .cg{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}#kpd .cg a{background:#fff;border:1px solid #E3E7EE;border-radius:12px;padding:14px 16px;text-decoration:none;color:#0E1A2B;display:flex;flex-direction:column;gap:4px}#kpd .cg a span{font-size:13px;color:#5B6675}#kpd .cg a i{font-style:normal;font-size:13px;font-weight:600;color:#1F4E8C}' +
    '#kpd-bar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#14284B;color:#fff;padding:12px 16px;font-family:Inter,sans-serif;display:none}#kpd-bar .in{max-width:1240px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px}#kpd-bar a{height:40px;padding:0 18px;border-radius:8px;background:#fff;color:#14284B;display:inline-flex;align-items:center;text-decoration:none;font-weight:700}';

  function build() {
    var m = window.productDetailModel; if (!m || !CFG[m.productId] || document.getElementById('kpd')) return;
    var c = CFG[m.productId]; var CZ = window.KPD_CZ || (c.cizimNet && BASE ? BASE + c.cizimNet : IMG + c.cizim);
    var anchor = document.querySelector('.ProductDetail'); if (!anchor) return;
    var lbl = {}; (m.productVariantData || []).forEach(function (v) { lbl[v.urunID] = String(v.tanim).replace(/\s*mm$/, ''); });
    var tes = ''; var te = [].slice.call(document.querySelectorAll('.ProductDetail div')).filter(function (e) { return e.children.length < 3 && /Tahmini teslimat/.test(e.textContent); }).pop();
    if (te) { var mm = te.textContent.match(/(\d+)\s*gün/); if (mm) tes = mm[1]; }
    var rows = (m.products || []).map(function (p) {
      var KM = c.tip === 'km', kp = String(p.stokKodu).replace(/-(C|PP)$/, '').replace(/-IS$/, '').split('-');
      var key = kp.slice(-2).join('-'); var o = c.olcu[key] || ['–', '–', '–'];
      var pr = (p.indirimliFiyati > 0 && p.indirimliFiyati < p.satisFiyati) ? p.indirimliFiyati : p.satisFiyati;
      var d1 = KM ? (parseInt(kp[kp.length - 2], 10) / 10 || 0) : (parseFloat(String(lbl[p.id] || '').replace('Ø', '').replace(',', '.')) || 0);
      var by = KM ? kp[kp.length - 1] : '';
      return { id: p.id, ad: KM ? 'Ø' + String(d1).replace('.', ',') + ' · ' + by.replace('D', 'xD') : (lbl[p.id] || p.stokKodu), by: by, d1: d1, l1: o[0], d: o[1], l: o[2], kod: p.stokKodu, gun: (p.tahminiTeslimSuresiGoster !== false && p.tahminiTeslimSuresi > 0) ? p.tahminiTeslimSuresi : tes, fiyat: pr > 0 && window.KTEKLIF === false ? pr : 0, tlf: pr > 0 && window.KTEKLIF === false && p.satisFiyati > 0 ? (p.urunSepetFiyati || 0) * pr / p.satisFiyati : 0, adet: 1, sepette: false, teklif: false };
    }).sort(function (a, b) { return a.by === b.by ? a.d1 - b.d1 : (a.by < b.by ? -1 : 1); });
    var S = { f: 'all', rows: rows, sepet: 0, toplam: 0 };
    function okf(f, r) { if (f === 'all') return true; if (c.tip === 'km') return r.by === f || (f === 'a' && r.d1 <= 8) || (f === 'b' && r.d1 >= 10); return (f === 'p' && r.fiyat > 0) || (f === 'a' && r.d1 <= 5) || (f === 'b' && r.d1 >= 6 && r.d1 <= 10) || (f === 'c' && r.d1 >= 12); }
    var FL = (c.fl || [['all', 'Tümü'], ['p', 'Fiyatlı ölçüler'], ['a', 'Ø1–Ø5'], ['b', 'Ø6–Ø10'], ['c', 'Ø12–Ø20']]).filter(function (f) { return f[0] === 'all' || (f[0] === 'p' ? rows.some(function (r) { return !(r.fiyat > 0); }) && rows.some(function (r) { return r.fiyat > 0; }) : rows.some(function (r) { return okf(f[0], r); })); });
    var MM = c.tip === 'km' ? '' : ' mm', L1A = c.l1ad || 'Kesim boyu';
    function ok(r) { return okf(S.f, r); }

    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var root = document.createElement('div'); root.id = 'kpd';
    var bar = document.createElement('div'); bar.id = 'kpd-bar'; document.body.appendChild(bar);

    function hero() {
      var RS = c.resim ? IMG + c.resim : CZ;
      var diger = c.diger.map(function (d) { return '<a href="' + d[1] + '">' + esc(d[0]) + ' →</a>'; }).join('');
      return '<div class="h"><div class="g"><div class="th"><button type="button" class="on" data-im="' + (c.resim || 'cz0') + '" aria-label="Ürün resmi"><img src="' + RS + '" alt=""></button><button type="button" data-im="cz" aria-label="Teknik resim"><img src="' + CZ + '" alt="" style="padding:4px"></button></div>' +
        '<div class="big"><img id="kpd-big" src="' + RS + '" alt="' + esc(c.baslik) + '"><img class="zm" id="kpd-zm" src="' + RS + '" alt=""' + (c.resim ? '' : ' style="display:none"') + '><img class="cz" id="kpd-bigcz" src="' + CZ + '" alt="Teknik resim" style="display:none"></div></div>' +
        '<div class="r"><div><div class="et">' + esc(c.etiket) + '</div><h1 class="t">' + esc(c.baslik) + '</h1><div class="ml"><span class="iso" style="background:' + c.isoRenk + ';color:' + c.isoYazi + '">' + c.iso + '</span><b style="font-weight:600">' + esc(c.mat) + '</b><span style="color:#5B6675">' + esc(c.matAlt) + '</span></div></div>' +
        '<p class="d">' + esc(c.aciklama) + '</p>' +
        '<div class="mid"><div class="bs"><div class="k">BAŞKA SEÇENEKLER</div><div class="ln"><span>Farklı malzeme için:</span>' + diger + '</div>' + (c.alts || [c.alt]).map(function (x) { return '<div class="ln"><span>' + x[0] + '</span><a href="' + x[2] + '">' + x[1] + '</a></div>'; }).join('') + '</div></div>' +
        '<div class="bt"><div class="inf"><span>Fiyatlar <b>KDV hariç</b></span><i>·</i><a class="by" href="/UyeGiris">Bayi fiyatı için giriş yapın →</a></div><div class="bb"><a class="pr" href="#kpd-liste">Ölçü seç ↓</a><a class="wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, ' + m.productName + ' hakkında bilgi almak istiyorum. ' + location.href) + '">WhatsApp</a></div></div></div></div>';
    }
    function liste() {
      var h = '<div class="lw" id="kpd-liste"><div class="ls"><div class="sh"><div class="lh"><h2>Ölçü seç (mm)</h2><div class="fl">' +
        FL.map(function (f) { return '<button type="button" data-f="' + f[0] + '" class="' + (S.f === f[0] ? 'on' : '') + '">' + f[1] + '</button>'; }).join('') + '</div></div>' +
        '<div class="rw hd"><span>Ø D1</span><span>L1</span><span>Sap Ø D</span><span>L</span><span>Stok kodu</span><span>Teslim</span><span>Fiyat</span><span>Adet · sepet</span></div></div>' +
        '<div class="tw"><div class="tb">';
      S.rows.forEach(function (r, i) {
        if (!ok(r)) return;
        var q = '<div class="qt"><button type="button" data-q="-1" data-i="' + i + '" aria-label="Adedi azalt">−</button><span>' + r.adet + '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="Adedi artır">+</button></div>';
        var act = r.fiyat > 0 ? (r.sepette ? '<span class="ok">Sepette ✓</span>' : '<button type="button" class="b1" data-add="' + i + '">Sepete ekle</button>')
          : '<button type="button" class="b2' + (r.teklif ? ' on' : '') + '" data-tk="' + i + '">' + (r.teklif ? 'Listede ✓' : 'Teklif iste') + '</button>';
        h += '<div class="rw" data-r="' + i + '"><b>' + esc(r.ad) + '</b><span>' + r.l1 + '</span><span>' + r.d + '</span><span>' + r.l + '</span><span class="sk">' + esc(r.kod) + '</span>' +
          (r.fiyat > 0 ? '<span class="tl">' + (r.gun && r.gun <= 15 ? 'En geç ' + r.gun + ' gün' : 'Sorunuz') + '</span><span><b style="color:#14284B">' + eur(r.fiyat) + '</b>' + (r.tlf ? '<small class="tr">≈ ' + tl(r.tlf) + '</small>' : '') + '</span>' : '<span style="color:#5B6675">Sorunuz</span><span style="font-weight:600;color:#5B6675">Fiyat sorunuz</span>') +
          '<div class="ac">' + q + act + '</div></div>';
      });
      var nt = S.rows.filter(function (r) { return r.teklif; }).length;
      h += '</div></div><div class="nt" style="padding:10px 16px">Fiyatlar adet başına · TL karşılığı günün kuruyla, kesin tutar sepette · Fiyatsız ölçülerde adet girip "Teklif iste" ile listeye ekleyin, hepsini tek mesajla gönderin</div><div class="ft"><span>Bayi misiniz? <a href="/UyeGiris">Giriş yapın, bayi fiyatlarını görün</a></span>' + (nt ? '<button type="button" data-wa="1">' + nt + ' ölçü için WhatsApp\'tan teklif iste</button>' : '') + '</div></div>' +
        '<aside class="sp"><div class="k">TEKNİK RESİM</div><div class="czw"><img src="' + CZ + '" alt="Teknik resim">' + ['d1', 'd', 'l1', 'l'].map(function (k) { var y = (c.yazi || {})[k]; return y ? '<span class="ov ' + (y[2] || '') + '" data-ov="' + k + '" style="left:' + y[0] + '%;top:' + y[1] + '%"></span>' : ''; }).join('') + '</div><div class="lg"><b>D1</b><span>Kesici çap</span><b>L1</b><span>' + L1A + '</span><b>D</b><span>Sap çapı</span><b>L</b><span>Toplam boy</span></div><div class="sel" id="kpd-sel">Satırın üzerine gelin, ölçüler burada görünür.</div></aside></div>';
      return h;
    }
    function tutucu() {
      return '<div class="tt"><h2>' + (c.tt || 'Bu frezeye uygun tutucular') + '</h2><div class="s">Seçtiğiniz ölçünün sap çapına uygun tutucuyu aynı siparişe ekleyebilirsiniz.</div><div class="cg">' +
        '<a href="/tutucu"><b>ER pens tutucu</b><span>Genel kullanım · ER pens ile</span><i>Tutuculara git →</i></a>' +
        '<a href="/tutucu"><b>Hidrolik tutucu</b><span>Düşük salgı · ince işlemler</span><i>Tutuculara git →</i></a>' +
        '<a href="/tutucu"><b>Shrink tutucu</b><span>Yüksek devir · rijit bağlama</span><i>Tutuculara git →</i></a></div></div>';
    }
    function cizBar() {
      var n = 0, t = 0, tt = 0; S.rows.forEach(function (r) { if (r.sepette) { n++; t += r.fiyat * r.adet; tt += r.tlf * r.adet; } });
      bar.style.display = n ? 'block' : 'none';
      bar.innerHTML = '<div class="in"><span>Sepette <b>' + n + ' ölçü</b> · <b>' + eur(t) + '</b> <span style="color:#C9D4E5">(≈ ' + tl(tt) + ') KDV hariç</span></span><a href="/checkout">Sepete git →</a></div>';
    }
    function render() { root.innerHTML = hero() + liste() + tutucu(); cizBar(); }

    root.addEventListener('mouseover', function (e) {
      var w = e.target.closest && e.target.closest('.rw[data-r]'); var el = document.getElementById('kpd-sel'); if (!w || !el) return;
      var r = S.rows[+w.dataset.r]; var V = { d1: 'D1 ' + (c.tip === 'km' ? 'Ø' + String(r.d1).replace('.', ',') : r.ad), d: 'D Ø' + r.d, l1: 'L1 ' + r.l1, l: 'L ' + r.l }; [].forEach.call(root.querySelectorAll('.sp .ov'), function (o) { o.textContent = V[o.dataset.ov]; o.style.display = 'block'; }); el.innerHTML = '<b>' + esc(r.ad) + MM + '</b><br>L1 ' + L1A.toLowerCase() + ' <b>' + r.l1 + '</b> · Sap Ø <b>' + r.d + '</b> · L toplam <b>' + r.l + '</b> mm';
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.im) { var cz = b.dataset.im === 'cz'; document.getElementById('kpd-big').style.display = cz ? 'none' : ''; document.getElementById('kpd-zm').style.display = (cz || !c.resim) ? 'none' : ''; document.getElementById('kpd-bigcz').style.display = cz ? '' : 'none';  [].forEach.call(root.querySelectorAll('.th button'), function (x) { x.classList.toggle('on', x === b); }); return; }
      if (b.dataset.f) { S.f = b.dataset.f; render(); return; }
      if (b.dataset.q) { var r = S.rows[+b.dataset.i]; r.adet = Math.max(1, r.adet + (+b.dataset.q)); render(); return; }
      if (b.dataset.tk) { var t = S.rows[+b.dataset.tk]; t.teklif = !t.teklif; render(); return; }
      if (b.dataset.add) {
        var a = S.rows[+b.dataset.add]; b.disabled = true; b.textContent = 'Ekleniyor…';
        try {
          window.sepeteEkle(a.id, a.adet, 0, 0, 0, '', false, function () { }, undefined, true, undefined, m.productId);
          a.sepette = true; setTimeout(function () { try { window.refreshSepet && window.refreshSepet(); } catch (x) { } }, 800);
        } catch (x) { b.disabled = false; b.textContent = 'Sepete ekle'; alert('Sepete eklenemedi, lütfen tekrar deneyin.'); return; }
        render(); return;
      }
      if (b.dataset.wa) {
        var sec = S.rows.filter(function (r) { return r.teklif; }).map(function (r) { return '- ' + r.ad + MM + ' (' + r.kod + ') × ' + r.adet + ' adet'; }).join('\n');
        window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, ' + m.productName + ' için fiyat teklifi istiyorum:\n' + sec + '\n' + location.href), '_blank');
      }
    });

    render();
    anchor.parentNode.insertBefore(root, anchor);
    anchor.style.display = 'none';
    var tab = document.getElementById('divUrunOzellikAlani'); if (tab) tab.style.display = 'none';
    var bz = document.getElementById('BenzerUrunDiv'); if (bz) { var w = document.createElement('div'); w.className = 'bz'; w.appendChild(bz); root.parentNode.insertBefore(w, root.nextSibling); }
  }
  function go() { try { build(); } catch (e) { } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  var k = 0, t = setInterval(function () { go(); if (++k > 20 || document.getElementById('kpd')) clearInterval(t); }, 300);
})();
