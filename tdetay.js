/* KALDOR tutucu detay v1 (01.12.2026, parmak freze Örnek 5 düzeni) — yalnız CFG'deki ürünlerde çalışır; ölçüler ürünün kendi "Ölçü tablosu"ndan okunur */
(function () {
  var IMG = 'https://static.ticimax.cloud/75802/uploads/urunresimleri/buyuk/';
  var WA = '905013335887';
  var CFG = {
    946: {
      etiket: 'KALDOR CORE · BT40', baslik: 'ER Pens Tutucu · BT40',
      bag: 'BT40 (MAS 403)', bagAlt: 'ER16 – ER40 pens',
      aciklama: 'BT40 işleme merkezleri için ER pens tutucu. DIN 6499 ER pensle Ø1–26 mm sap bağlar; salgı ≤ 0,003 mm, G2.5 balanslı.',
      satirlar: [
        ['Farklı bağlantı için:', [['BT30', '/bt30-pens-er-tutucu-core'], ['BT50', '/bt50-pens-er-tutucu-core'], ['SK40', '/sk40-pens-er-tutucu-core'], ['SK50', '/sk50-pens-er-tutucu-core'], ['HSK63', '/hsk63-pens-er-tutucu-core'], ['HSK100', '/hsk100-pens-er-tutucu-core']]],
        ['Farklı tutucu tipi:', [['Hidrolik', '/bt40-hidrolik-tutucu-core'], ['Shrink', '/bt40-shrink-tutucu-core'], ['Weldon', '/bt40-weldon-tutucu-core']]],
        ['Daha yüksek performans:', [['Aynı ürünün PRO serisi', '/bt40-pens-er']]]
      ],
      kirp: 15, /* teknik resmin gösterilen bölümünün üst sınırı (%) — yükseklik tüm ürünlerde sabit %60 */
      yazi: { 'L': [64.1, 15.3, ''], 'D': [73.5, 58.3, 'v'], 'D1': [92.9, 58.3, 'v'] }, /* orijinal harflerin merkezi; değer harfin yerine yazılır */
      lejant: [['L', 'Tutucu boyu'], ['D', 'Gövde çapı'], ['D1', 'Somun çapı'], ['Sıkma', 'Pens sıkma aralığı'], ['M', 'Çekme civatası dişi (M16)']]
    },
    947: {
      etiket: 'KALDOR CORE · BT40', baslik: 'Hidrolik Tutucu · BT40',
      bag: 'BT40 (MAS 403)', bagAlt: 'Ø6 – Ø32 mm sıkma',
      aciklama: 'BT40 işleme merkezleri için hidrolik tutucu. h6 toleranslı Ø6–32 mm saplı takımları hassas bağlar; delik delme, raybalama, bara ve frezeleme için.',
      satirlar: [
        ['Farklı bağlantı için:', [['BT30', '/bt30-hidrolik-tutucu-core'], ['BT50', '/bt50-hidrolik-tutucu-core'], ['SK40', '/sk40-hidrolik-tutucu-core'], ['SK50', '/sk50-hidrolik-tutucu-core'], ['HSK63', '/hsk63-hidrolik-tutucu-core'], ['HSK100', '/hsk100-hidrolik-tutucu-core']]],
        ['Farklı tutucu tipi:', [['ER Pens', '/bt40-pens-er-tutucu-core'], ['Shrink', '/bt40-shrink-tutucu-core'], ['Weldon', '/bt40-weldon-tutucu-core']]],
        ['Daha yüksek performans:', [['Aynı ürünün PRO serisi', '/bt40-hidrolik-slim']]]
      ],
      kolAd: ['d', 'L'], ekKol: ['D', 'D1', 'G'], ekAnahtar: /HID(\d+-\d+)/,
      ek: { '06-065':['26','44,5','M5'], '06-090':['26','44,5','M5'], '06-150':['26','50','M5'], '06-200':['26','44,5','M5'], '08-065':['28','44,5','M6'], '08-090':['28','44,5','M6'], '08-150':['28','50','M6'], '08-200':['28','44,5','M6'], '10-065':['30','44,5','M8×1'], '10-090':['30','44,5','M8×1'], '10-150':['30','50','M8×1'], '10-200':['30','44,5','M8×1'], '12-065':['32','44,5','M10×1'], '12-090':['32','44,5','M10×1'], '12-150':['32','50','M10×1'], '12-200':['32','44,5','M10×1'], '14-065':['34','44,5','M10×1'], '14-090':['34','44,5','M10×1'], '14-150':['34','50','M10×1'], '14-200':['34','44,5','M10×1'], '16-065':['38','50','M12×1'], '16-090':['38','50','M12×1'], '16-150':['38','50','M12×1'], '16-200':['38','50','M12×1'], '18-065':['40','50','M8×1'], '18-090':['40','50','M12×1'], '18-150':['40','50','M12×1'], '18-200':['40','50','M12×1'], '20-065':['42','50','M10×1'], '20-090':['42','50','M12×1'], '20-150':['42','50','M16×1'], '20-200':['42','50','M16×1'], '25-100':['57','62','M16×1'], '25-150':['57','62','M16×1'], '25-200':['57','62','M16×1'], '32-105':['64','—','M16×1'], '32-150':['64','—','M16×1'], '32-200':['64','—','M16×1'] },
      kirp: 18,
      yazi: { 'L': [56.0, 10.3, ''], 'd': [81.0, 53.3, 'v'], 'D': [85.1, 53.3, 'v'], 'D1': [89.7, 53.3, 'v'], 'G': [47.8, 84.0, ''] },
      lejant: [['d', 'Sıkma çapı (h6 sap)'], ['L', 'Tutucu boyu'], ['D', 'Burun çapı'], ['D1', 'Gövde çapı'], ['G', 'Boy ayar vidası dişi']]
    }
  };
  var KH = 60, PANEL = 432; /* STANDART (BT40 ER Pens 946 referans): teknik resim alanı yüksekliği %60, panel genişliği 432 px; tablo = kalan genişlik; Başka seçenekler + açıklama sağ kenarı tablo ile hizalı */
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
    '#kpd .tw{overflow-x:auto}@media(max-width:999px){#kpd .tb{min-width:820px}}#kpd .rw{display:grid;grid-template-columns:var(--kc,.8fr .6fr .6fr .6fr .8fr 1.6fr 1.2fr 1fr 2.1fr);align-items:center;gap:8px;padding:7px 16px;font-size:13.5px;border-top:1px solid #EEF1F5}' +
    '#kpd .rw.hd{background:#14284B;color:#fff;font-size:12px;font-weight:700;padding:10px 16px;border:0}#kpd .sk{color:#5B6675;font-size:12.5px}#kpd small.tr{display:block;font-size:11.5px;color:#5B6675;font-weight:500}#kpd .tl{font-size:12.5px;font-weight:600;color:#8A5300}#kpd .tl:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#B86E00;margin-right:6px}' +
    '#kpd .ac{display:flex;align-items:center;gap:6px}#kpd .qt{display:flex;align-items:center;border:1px solid #D5DBE4;border-radius:6px;height:34px}#kpd .qt button{width:30px;height:32px;border:0;background:transparent;font-size:16px;cursor:pointer;color:#14284B}#kpd .qt span{min-width:28px;text-align:center;font-weight:700;font-size:13px}' +
    '#kpd .b1{height:34px;padding:0 12px;border:0;border-radius:6px;background:#14284B;color:#fff;font:700 12.5px Inter,sans-serif;cursor:pointer}#kpd .b2{height:34px;padding:0 12px;border:1px solid #C9D2DE;border-radius:6px;background:#fff;color:#14284B;font:700 12.5px Inter,sans-serif;cursor:pointer}#kpd .b2.on{border:2px solid #1F4E8C;background:#EAF1FA}#kpd .ok{height:34px;padding:0 10px;border-radius:6px;background:#E6F3EA;color:#1A6B3A;display:inline-flex;align-items:center;font-size:12.5px;font-weight:700}' +
    '#kpd .ft{padding:12px 16px;border-top:1px solid #E3E7EE;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:#F8FAFC;font-size:13.5px;color:#5B6675}#kpd .ft button{height:38px;padding:0 14px;border:0;border-radius:8px;background:#1A6B3A;color:#fff;font:700 13.5px Inter,sans-serif;cursor:pointer}' +
    '#kpd .tt{margin-top:24px}#kpd .tt h2{margin:0 0 6px;font-size:17px;font-weight:700}#kpd .tt .s{font-size:13.5px;color:#5B6675;margin-bottom:12px}#kpd .cg{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}#kpd .cg a{background:#fff;border:1px solid #E3E7EE;border-radius:12px;padding:14px 16px;text-decoration:none;color:#0E1A2B;display:flex;flex-direction:column;gap:4px}#kpd .cg a span{font-size:13px;color:#5B6675}#kpd .cg a i{font-style:normal;font-size:13px;font-weight:600;color:#1F4E8C}' +
    '#kpd-bar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#14284B;color:#fff;padding:12px 16px;font-family:Inter,sans-serif;display:none}#kpd-bar .in{max-width:1240px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px}#kpd-bar a{height:40px;padding:0 18px;border-radius:8px;background:#fff;color:#14284B;display:inline-flex;align-items:center;text-decoration:none;font-weight:700}';

  CSS += '#kpd .gz{margin-top:24px;display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}#kpd .gz>div{flex:1 1 420px;background:#fff;border:1px solid #E3E7EE;border-radius:12px;padding:14px 16px}#kpd .gz h2{margin:0 0 10px;font-size:17px;font-weight:700}#kpd .gz table{width:100%;border-collapse:collapse;font-size:13.5px}#kpd .gz td,#kpd .gz th{text-align:left;padding:7px 8px;border-top:1px solid #EEF1F5;vertical-align:top}#kpd .gz th{color:#5B6675;font-weight:600;width:38%}' +
    '#kpd .bg{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:5px;background:#14284B;color:#fff;font-weight:700;font-size:12.5px;letter-spacing:.03em}#kpd .crp{position:relative;overflow:hidden}#kpd .crp img{position:absolute;left:0;width:100%}#kpd .kuyw{margin-top:24px}#kpd .sp .lg{grid-template-columns:auto 1fr auto 1fr;column-gap:8px}#kpd .rw.hd{font-size:13.5px;font-weight:600;letter-spacing:.01em}#kpd .rw .ac{justify-content:flex-end}#kpd .rw.hd span:last-child{text-align:right}#kpd .lw .ls{flex:1 1 auto}#kpd .lw .sp{flex:1 1 380px;max-width:640px}#kpd .rw[data-r]{padding-top:9px;padding-bottom:9px}#kpd .rw[data-r]:nth-child(even){background:#FAFBFD}#kpd .sp .ov{font-size:13px;background:#fff;padding:1px 3px;line-height:1.1}#kpd .sp .ov.v{transform:translate(-50%,-50%) rotate(-90deg)}#kpd .tw .tb{min-width:0}@media(max-width:1500px){#kpd .lw .ls{flex:1 1 auto}}#kpd .not{font-size:13px;color:#8A5300;background:#FFF6E5;border-radius:6px;padding:6px 10px;align-self:flex-start}';
  function tablolar() {
    var gen = null, olc = null;
    [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) {
      var r0 = t.querySelector('tr'); if (!r0) return; var h = r0.textContent;
      if (/Stok Kodu/i.test(h)) olc = t; else if (!gen && t.querySelectorAll('tr').length > 2 && r0.children.length === 2) gen = t;
    });
    return { gen: gen, olc: olc };
  }
  function build() {
    var m = window.productDetailModel; if (!m || !CFG[m.productId] || document.getElementById('kpd')) return;
    var c = CFG[m.productId]; var anchor = document.querySelector('.ProductDetail'); if (!anchor) return;
    var T = tablolar(); if (!T.olc) return;
    var hd = [].map.call(T.olc.querySelector('tr').children, function (x) { return x.textContent.trim(); });
    var map = {}; [].forEach.call(T.olc.querySelectorAll('tr'), function (tr, i) { if (!i) return; var v = [].map.call(tr.children, function (x) { return x.textContent.trim(); }); map[v[0]] = v; });
    /* sütunlar: Stok Kodu | Pens | L | D | D1 | Sıkma */
    var kol = hd.slice(1).map(function (h) { return h.replace(/\s*\(mm\)/, '').replace('Tutucu Boyu ', '').replace(' Aralığı', '').replace(' Ölçüsü', ''); });
    if (c.kolAd) c.kolAd.forEach(function (a, j) { kol[j] = a; }); if (c.ekKol) kol = kol.concat(c.ekKol);
    var resimler = (m.productImages || []).map(function (i) { var s = ''; for (var k in i) if (typeof i[k] === 'string' && /\.(jpg|png|webp)$/i.test(i[k])) { s = i[k]; break; } return s.split('/').pop(); }).filter(Boolean);
    var CZ = IMG + (resimler[1] || resimler[0]);
    var rows = (m.products || []).filter(function (p) { return p.aktif !== false; }).map(function (p) {
      var v = map[p.stokKodu] || [p.stokKodu]; if (c.ek) { var em = String(p.stokKodu).match(c.ekAnahtar); var ev = em && c.ek[em[1]]; v = v.concat(ev || c.ekKol.map(function () { return '–'; })); } var pr = (p.indirimliFiyati > 0 && p.indirimliFiyati < p.satisFiyati) ? p.indirimliFiyati : p.satisFiyati;
      return { id: p.id, kod: p.stokKodu, v: v.slice(1), grp: (v[1] || '').replace(/\s/g, ''), gun: (p.tahminiTeslimSuresiGoster !== false && p.tahminiTeslimSuresi > 0) ? p.tahminiTeslimSuresi : '', fiyat: pr > 0 ? pr : 0, tlf: pr > 0 && p.satisFiyati > 0 ? (p.urunSepetFiyati || 0) * pr / p.satisFiyati : 0, adet: 1, sepette: false, teklif: false };
    });
    function nm(s) { var x = parseFloat(String(s || '').replace(/[^\d,.]/g, '').replace(',', '.')); return isNaN(x) ? 0 : x; }
    rows.sort(function (a, b) { return (nm(a.v[0]) - nm(b.v[0])) || (nm(a.v[1]) - nm(b.v[1])); });
    var gruplar = []; rows.forEach(function (r) { if (r.grp && gruplar.indexOf(r.grp) < 0) gruplar.push(r.grp); });
    var fiy = rows.filter(function (r) { return r.fiyat > 0; }).map(function (r) { return r.fiyat; });
    var S = { f: 'all', rows: rows };
    var FL = [['all', 'Tümü']].concat(gruplar.map(function (g) { return [g, g]; }));
    function ok(r) { return S.f === 'all' || r.grp === S.f; }

    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var root = document.createElement('div'); root.id = 'kpd';
    var bar = document.createElement('div'); bar.id = 'kpd-bar'; document.body.appendChild(bar);
    var nk = kol.length; root.style.setProperty('--kc', 'minmax(72px,1fr) ' + kol.slice(1).map(function (k) { return k.length > 3 ? 'minmax(64px,1fr)' : 'minmax(50px,.8fr)'; }).join(' ') + ' minmax(186px,2fr) minmax(124px,1.4fr) minmax(96px,1.1fr) 206px');
    var kp = [c.kirp || 0, (c.kirp || 0) + KH], kh = KH;

    function hero() {
      var th = resimler.map(function (r, i) { return '<button type="button" class="' + (i ? '' : 'on') + '" data-im="' + i + '" aria-label="Resim ' + (i + 1) + '"><img src="' + IMG + r + '" alt=""' + (i ? ' style="padding:4px"' : '') + '></button>'; }).join('');
      var bs = c.satirlar.map(function (s) { return '<div class="ln"><span>' + esc(s[0]) + '</span>' + s[1].map(function (l) { return '<a href="' + l[1] + '">' + esc(l[0]) + ' →</a>'; }).join('') + '</div>'; }).join('');
      var ara = fiy.length ? eur(Math.min.apply(0, fiy)) + (Math.max.apply(0, fiy) > Math.min.apply(0, fiy) ? ' – ' + eur(Math.max.apply(0, fiy)) : '') : '';
      return '<div class="h"><div class="g"><div class="th">' + th + '</div>' +
        '<div class="big"><img id="kpd-big" src="' + IMG + resimler[0] + '" alt="' + esc(c.baslik) + '"></div></div>' +
        '<div class="r"><div><div class="et">' + esc(c.etiket) + '</div><h1 class="t">' + esc(c.baslik) + '</h1><div class="ml"><span class="bg">' + esc(c.bag.split(' ')[0]) + '</span><b style="font-weight:600">' + esc(c.bag) + '</b><span style="color:#5B6675">· ' + esc(c.bagAlt) + '</span></div></div>' +
        '<p class="d">' + esc(c.aciklama) + '</p>' +
        '<div class="mid"><div class="bs"><div class="k">BAŞKA SEÇENEKLER</div>' + bs + '</div></div>' +
        (c.not ? '<div class="not">' + esc(c.not) + '</div>' : '') + '<div class="bt"><div class="inf">' + (ara ? '<span><b>' + ara + '</b></span><i>·</i>' : '') + '<span>Fiyatlar <b>KDV hariç</b></span><i>·</i><a class="by" href="/UyeGiris">Bayi fiyatı için giriş yapın →</a></div><div class="bb"><a class="pr" href="#kpd-liste">Ölçü seç ↓</a><a class="wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, ' + m.productName + ' hakkında bilgi almak istiyorum. ' + location.href) + '">WhatsApp</a></div></div></div></div>';
    }
    function liste() {
      var h = '<div class="lw" id="kpd-liste"><div class="ls"><div class="sh"><div class="lh"><h2>Ölçü seç (mm)</h2><div class="fl">' +
        FL.map(function (f) { return '<button type="button" data-f="' + f[0] + '" class="' + (S.f === f[0] ? 'on' : '') + '">' + f[1] + '</button>'; }).join('') + '</div></div>' +
        '<div class="rw hd">' + kol.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '<span>Stok kodu</span><span>Teslim</span><span>Fiyat</span><span>Adet · sepet</span></div></div><div class="tw"><div class="tb">';
      S.rows.forEach(function (r, i) {
        if (!ok(r)) return;
        var q = '<div class="qt"><button type="button" data-q="-1" data-i="' + i + '" aria-label="Adedi azalt">−</button><span>' + r.adet + '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="Adedi artır">+</button></div>';
        var act = r.fiyat > 0 ? (r.sepette ? '<span class="ok">Sepette ✓</span>' : '<button type="button" class="b1" data-add="' + i + '">Sepete ekle</button>')
          : '<button type="button" class="b2' + (r.teklif ? ' on' : '') + '" data-tk="' + i + '">' + (r.teklif ? 'Listede ✓' : 'Teklif iste') + '</button>';
        h += '<div class="rw" data-r="' + i + '">' + r.v.map(function (x, j) { return j ? '<span>' + esc(x) + '</span>' : '<b>' + esc(x) + '</b>'; }).join('') + '<span class="sk">' + esc(r.kod) + '</span>' +
          (r.fiyat > 0 ? '<span class="tl">' + (r.gun ? 'En geç ' + r.gun + ' gün' : 'Sipariş üzerine') + '</span><span><b style="color:#14284B">' + eur(r.fiyat) + '</b>' + (r.tlf ? '<small class="tr">≈ ' + tl(r.tlf) + '</small>' : '') + '</span>' : '<span class="sk">—</span><span style="font-weight:600;color:#5B6675">Fiyat sorunuz</span>') +
          '<div class="ac">' + q + act + '</div></div>';
      });
      var nt = S.rows.filter(function (r) { return r.teklif; }).length;
      h += '</div></div><div class="nt" style="padding:10px 16px">Fiyatlar adet başına · TL karşılığı günün kuruyla, kesin tutar sepette</div><div class="ft"><span>Bayi misiniz? <a href="/UyeGiris">Giriş yapın, bayi fiyatlarını görün</a></span>' + (nt ? '<button type="button" data-wa="1">' + nt + ' ölçü için WhatsApp\'tan teklif iste</button>' : '') + '</div></div>' +
        '<aside class="sp"><div class="k">TEKNİK RESİM</div><div class="czw crp" style="padding-top:' + kh + '%"><img src="' + CZ + '" alt="Teknik resim" style="top:' + (-kp[0] / kh * 100) + '%">' +
        Object.keys(c.yazi || {}).map(function (k) { var y = c.yazi[k]; return '<span class="ov ' + (y[2] || '') + '" data-ov="' + k + '" style="left:' + y[0] + '%;top:' + y[1] + '%"></span>'; }).join('') + '</div>' +
        '<div class="lg">' + (c.lejant || []).map(function (l) { return '<b>' + esc(l[0]) + '</b><span>' + esc(l[1]) + '</span>'; }).join('') + '</div><div class="sel" id="kpd-sel">Satırın üzerine gelin, ölçüler burada görünür.</div></aside></div>';
      return h;
    }
    function genel() {
      if (!T.gen) return '';
      var tr = [].map.call(T.gen.querySelectorAll('tr'), function (x) { var c2 = x.children; return '<tr><th>' + esc(c2[0].textContent.trim()) + '</th><td>' + esc((c2[1] || c2[0]).textContent.trim()) + '</td></tr>'; }).join('');
      return '<div class="gz"><div><h2>Genel özellikler</h2><table>' + tr + '</table></div></div>';
    }
    function cizBar() {
      var n = 0, t = 0, tt = 0; S.rows.forEach(function (r) { if (r.sepette) { n++; t += r.fiyat * r.adet; tt += r.tlf * r.adet; } });
      bar.style.display = n ? 'block' : 'none';
      bar.innerHTML = '<div class="in"><span>Sepette <b>' + n + ' ölçü</b> · <b>' + eur(t) + '</b> <span style="color:#C9D4E5">(≈ ' + tl(tt) + ') KDV hariç</span></span><a href="/checkout">Sepete git →</a></div>';
    }
    var kuy = document.querySelector('.ProductDetail .kuy');
    function render() { root.innerHTML = hero() + liste() + '<div id="kpd-kuy" class="kuyw"></div>' + genel(); if (kuy) root.querySelector('#kpd-kuy').appendChild(kuy); cizBar(); }

    root.addEventListener('mouseover', function (e) {
      var w = e.target.closest && e.target.closest('.rw[data-r]'); var el = document.getElementById('kpd-sel'); if (!w || !el) return;
      var r = S.rows[+w.dataset.r]; var V = {}; kol.forEach(function (k, j) { V[k] = r.v[j]; });
      [].forEach.call(root.querySelectorAll('.sp .ov'), function (o) { var k = o.dataset.ov; if (V[k] != null) { o.textContent = k + ' ' + V[k]; o.style.display = 'block'; } });
      el.innerHTML = '<b>' + esc(r.v[0]) + ' · L ' + esc(V.L || '') + ' mm</b><br>' + kol.slice(2).map(function (k) { return k + ' <b>' + esc(V[k]) + '</b>'; }).join(' · ');
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.im != null && root.contains(b) && b.closest('.th')) { var i = +b.dataset.im; document.getElementById('kpd-big').src = IMG + resimler[i]; [].forEach.call(root.querySelectorAll('.th button'), function (x) { x.classList.toggle('on', x === b); }); return; }
      if (b.dataset.f) { S.f = b.dataset.f; render(); return; }
      if (b.dataset.q) { var r = S.rows[+b.dataset.i]; r.adet = Math.max(1, r.adet + (+b.dataset.q)); render(); return; }
      if (b.dataset.tk) { var t = S.rows[+b.dataset.tk]; t.teklif = !t.teklif; render(); return; }
      if (b.dataset.add) {
        var a = S.rows[+b.dataset.add]; b.disabled = true; b.textContent = 'Ekleniyor…';
        try { window.sepeteEkle(a.id, a.adet, 0, 0, 0, '', false, function () { }, undefined, true, undefined, m.productId); a.sepette = true; setTimeout(function () { try { window.refreshSepet && window.refreshSepet(); } catch (x) { } }, 800); }
        catch (x) { b.disabled = false; b.textContent = 'Sepete ekle'; alert('Sepete eklenemedi, lütfen tekrar deneyin.'); return; }
        render(); return;
      }
      if (b.dataset.wa) {
        var sec = S.rows.filter(function (r) { return r.teklif; }).map(function (r) { return '- ' + r.v.join(' / ') + ' (' + r.kod + ') × ' + r.adet + ' adet'; }).join('\n');
        window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, ' + m.productName + ' için fiyat teklifi istiyorum:\n' + sec + '\n' + location.href), '_blank');
      }
    });
    function hiza() {
      var bs = root.querySelector('.bs'), ls = root.querySelector('.lw .ls'), sp = root.querySelector('.lw .sp'), d = root.querySelector('p.d'); if (!bs || !ls) return;
      var K = root.getBoundingClientRect(), W = Math.round(K.width - PANEL - 20);
      if (window.innerWidth > 1200 && W > 760) { ls.style.flex = '0 0 ' + W + 'px'; if (sp) { sp.style.flex = '0 0 ' + PANEL + 'px'; sp.style.maxWidth = PANEL + 'px'; } } else { ls.style.flex = ''; if (sp) { sp.style.flex = ''; sp.style.maxWidth = ''; } }
      var R = ls.getBoundingClientRect().right;
      bs.style.width = Math.max(320, Math.round(R - bs.getBoundingClientRect().left)) + 'px'; bs.style.maxWidth = 'none';
      if (d) d.style.maxWidth = Math.max(300, Math.round(R - d.getBoundingClientRect().left)) + 'px';
    }
    var _r = render; render = function () { _r(); hiza(); }; window.addEventListener('resize', hiza);
    render();
    anchor.parentNode.insertBefore(root, anchor); hiza(); setTimeout(hiza, 250); setTimeout(hiza, 1200); window.addEventListener('load', hiza);
    anchor.style.display = 'none';
    var bz = document.getElementById('BenzerUrunDiv'); if (bz) { var w = document.createElement('div'); w.className = 'bz'; w.appendChild(bz); root.parentNode.insertBefore(w, root.nextSibling); }
  }
  function go() { try { build(); } catch (e) { window.__tdErr = String(e); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  var k = 0, t = setInterval(function () { go(); if (++k > 20 || document.getElementById('kpd')) clearInterval(t); }, 300);
})();
