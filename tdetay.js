/* KALDOR tutucu detay v5.9l (BMT 0°: C lejantı = bağlama yüzeyinden somun ucuna boy) v5.6 (BMT canlı/statik takım desteği) v5.5 (d1 sıkma sütunu tekil; iki çizimli Weldon resmi) v5.3 (teknik resimler kendi SVG çizimimiz: tabloda olmayan ölçü grupları gizlenir; teknik resim: alan çizim oranında, tabloda olmayan harfler silinir; panel başlık şeridi altında, kutu başlığı yok; 03.12.2026: uç standardı — fiyat kutusu € + ≈ TL + KDV, 'den başlayan fiyatlar, tek satır lejant, ek yalnız tutucu sayfalarında; bağlantı adı tek yerde; kater tablosu + dar sütunlar; sıkı panel 330; Şaft Çapı→D1; sığma kontrolü düzeltildi; fiyat yalnız € — uç standardı) — v2 (02.12.2026) — standart: BT40 ER Pens CORE (946) düzeni. Ürün listesi + teknik resim harf yerleri tdata.js'te (window.KTD_P).
   Ölçüler ürünün kendi "Ölçü" tablosundan, seçenekler Ticimax varyasyonlarından okunur. */
(function () {
  var IMG = 'https://static.ticimax.cloud/75802/uploads/urunresimleri/buyuk/';
  var WA = '905013335887';
  var KH = 60, PANEL = 432; /* teknik resim alanı yüksekliği %60, panel 432 px; tablo = kalan genişlik; Başka seçenekler + açıklama sağ kenarı tablo ile hizalı */
  var BAGM = { BT30: 'BT30 (MAS 403)', BT40: 'BT40 (MAS 403)', BT50: 'BT50 (MAS 403)', SK40: 'SK40 (DIN 69871)', SK50: 'SK50 (DIN 69871)', HSK63: 'HSK-A63 (DIN 69893)', HSK100: 'HSK-A100 (DIN 69893)', BBT40: 'BBT40 çift temaslı (MAS 403)', BBT50: 'BBT50 çift temaslı (MAS 403)', 'HSK-T63': 'HSK-T63 (Dm 63 mm)', 'HSK-T100': 'HSK-T100 (Dm 100 mm)', 'Capto C6': 'Capto C6 (ISO 26623, Dm 63 mm)', 'Capto C8': 'Capto C8 (ISO 26623, Dm 80 mm)' };
  var CONNS = ['BT30', 'BT40', 'BT50', 'BBT40', 'BBT50', 'SK40', 'SK50', 'HSK63', 'HSK100', 'HSK-T63', 'HSK-T100', 'Capto C6', 'Capto C8'];
  var TIP = [['mini', /Mini ER/i, 'Mini ER', 'mini ER pens tutucu'], ['er', /ER Pens/i, 'ER Pens', 'ER pens tutucu'], ['hid', /Hidrolik/i, 'Hidrolik', 'hidrolik tutucu'], ['shk', /Soğutma/i, 'Shrink soğutmalı', 'soğutma kanallı shrink tutucu'], ['shs', /Slim/i, 'Shrink Slim', 'slim shrink tutucu'], ['sh', /Shrink/i, 'Shrink', 'shrink tutucu'], ['wel', /Weldon/i, 'Weldon', 'Weldon tutucu'], ['bil', /Bilyalı/i, 'Bilyalı pens', 'bilyalı pens tutucu'], ['mal', /Malafa/i, 'Malafa', 'alın kamalı malafa tutucu'], ['vid', /Vidalı/i, 'Vidalı', 'vidalı tutucu']];
  var TSIRA = ['er', 'hid', 'sh', 'wel', 'shs', 'mal', 'bil', 'mini', 'shk', 'vid'];
  function coz(nm) {
    var c = (nm.match(/^(BBT40|BBT50|BT30|BT40|BT50|SK40|SK50|HSK63|HSK100|HSK-T63|HSK-T100|Capto C6|Capto C8)(?=\s)/) || [])[1] || '';
    var s = /\bPRO\s*$/.test(nm) ? 'PRO' : (/\bCORE\s*$/.test(nm) ? 'CORE' : '');
    var ad = nm.replace(c, '').replace(/\b(PRO|CORE)\s*$/, '').trim();
    if (/^(ER (Sızdırmaz )?Pens|Kılavuz Pensi|C Tipi Pens|Bilyalı Pens|Hidrolik Pens|ER Pens Somunu|ER Pens Anahtarı|HSK .*Soğutma Borusu|BT\d0 Çekme C[iı]vatası|Shrink Uzatma)/i.test(nm)) return { c: '', s: '', t: 'ko', ak: true, tAd: 'Aksesuar', tKucuk: 'aksesuar', ad: nm, ko: true, kod: '', seri: '', yon: '', uc: false, tut: false, kat: false };
    var kom = nm.match(/^(KSB-[A-Z]|KS62|KS6|KSG|KP16|KP26|KM12|KM16)(?=[-\s])/);
    if (kom || /Kayar Otomat|Hızlı Değiştirme/i.test(nm)) { var kod0 = (nm.match(/^(\S+)/) || [])[1] || ''; return { c: '', s: '', t: 'ko', tAd: 'Kayar otomat', tKucuk: 'kayar otomat takımı', ad: nm, ko: true, kod: kod0, seri: kom ? kom[1].replace(/-[A-Z]$/, '') : '', yon: /(^|\s)Sağ(\s|$)/.test(nm) ? 'Sağ' : /(^|\s)Sol(\s|$)/.test(nm) ? 'Sol' : '', uc: /Ucu\b/.test(nm) && !/Tutucu/i.test(nm), tut: /Tutucu|Tutucusu/i.test(nm), kat: false, ht: /Kayar Otomat Torna Ucu/i.test(nm) }; }
    if (/Antivibrasyon/i.test(nm)) { var bas0 = /Başlığı/i.test(nm); return { c: c, s: s, t: 'av', tAd: bas0 ? 'Antivibrasyon başlığı' : 'Antivibrasyon', tKucuk: 'antivibrasyon', ad: ad.replace(/\s*\((SRDT|DT|SR)\)\s*/g, ' ').replace(/\s+/g, ' ').trim(), av: true, bas: bas0, yon: /(^|\s)Sağ(\s|$)/.test(nm) ? 'Sağ' : /(^|\s)Sol(\s|$)/.test(nm) ? 'Sol' : '' }; }
    var bmm = nm.match(/\b(BMT\d\d)\b/); if (bmm) { var st0 = /Statik/i.test(nm); return { c: bmm[1], s: '', t: 'bmt', tAd: st0 ? 'Statik takım' : 'Canlı takım', tKucuk: st0 ? 'statik takım' : 'canlı takım', ad: nm.replace(bmm[1], '').replace(/\s+/g, ' ').trim(), bmt: true, statik: st0 }; }
    if (/Kater Adaptörü/i.test(nm)) return { c: c, s: s, t: 'adp', tAd: 'Kater adaptörü', tKucuk: ad.replace(/^[A-ZÇÜ]/, function (x) { return x.toLocaleLowerCase('tr-TR'); }).toLocaleLowerCase('tr-TR'), ad: ad, kat: true };
    if (/Kater/i.test(nm)) {
      var kod = (ad.match(/^([A-Z]{4,6})\b/) || [])[1] || '';
      var yon = /(^|\s)Sağ(\s|$)/.test(ad) ? 'Sağ' : /(^|\s)Sol(\s|$)/.test(ad) ? 'Sol' : '';
      var ic = /İç Çap/i.test(ad), alin = /Alın/i.test(ad), yuv = /Yuvarlak/i.test(ad), hp = /\bHP\b/.test(ad);
      var aci = (ad.match(/(\d+(?:[,.]\d+)?°)/) || [])[1] || '';
      var grp = ic ? 'ic' : alin ? 'alin' : 'dis';
      var tk = (yuv ? 'yuvarlak uçlu ' : '') + (alin ? 'alın torna kateri' : ic ? 'iç çap torna kateri' : 'dış çap torna kateri');
      return { c: c, s: s, t: 'kat', tAd: 'Kater', tKucuk: tk, ad: ad, kat: true, kod: kod, kok: kod.replace(/[RLN]$/, ''), yon: yon, grp: grp, hp: hp, aci: aci, yuv: yuv };
    }
    var t = null; for (var i = 0; i < TIP.length; i++) if (TIP[i][1].test(nm)) { t = TIP[i]; break; }
    if (t && !/Tutucu/i.test(ad)) ad += ' Tutucu';
    return { c: c, s: s, t: t ? t[0] : '', tAd: t ? t[2] : '', tKucuk: t ? t[3] : ad.toLowerCase(), ad: ad };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function eur(v) { return v.toFixed(2).replace('.', ',') + ' €'; }
  function tl(v) { return Math.round(v).toLocaleString('tr-TR') + ' TL'; }
  function trs(v) { return v.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'; }
  function nk(s) { return String(s || '').toLowerCase().replace(/mm|ø|ø|\s|·|°|\./g, ''); }
  function sayi(s) { var x = parseFloat(String(s || '').replace(/[^\d,.]/g, '').replace(',', '.')); return isNaN(x) ? 0 : x; }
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
    '#kpd .lw{display:flex;gap:20px;align-items:flex-start;margin-top:24px}#kpd .lw .ls{flex:1 1 auto;min-width:0}#kpd .sp{flex:0 0 380px;position:sticky;top:16px;background:#fff;border:1px solid #E3E7EE;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:10px}#kpd .sp .k{font-size:11.5px;font-weight:700;letter-spacing:.06em;color:#5B6675}#kpd .sp img{width:100%;height:auto;display:block}#kpd .czw{position:relative}#kpd .czw .mk{position:absolute;background:#fff;transform:translate(-50%,-50%)}#kpd .ov{position:absolute;display:none;background:rgba(255,255,255,.94);color:#C2410C;font:500 12px/1.15 Inter,sans-serif;letter-spacing:-.1px;padding:0 2px;border-radius:3px;white-space:nowrap;transform:translate(-50%,-50%)}#kpd .ov.l{transform:translateY(-50%)}#kpd .ov.r{transform:translate(-100%,-50%)}#kpd .sp .lg{grid-template-columns:26px auto 26px auto}#kpd .sel{background:#F4F6F9;border-radius:8px;padding:10px 12px;font-size:13px;color:#36414F;line-height:1.5}#kpd .sel b{color:#14284B}#kpd .rw[data-r]:hover{background:#F4F8FD}#kpd .ls{background:#fff;border:1px solid #E3E7EE;border-radius:12px}#kpd .sh{position:sticky;top:0;z-index:5;background:#fff;border-radius:12px 12px 0 0;box-shadow:0 6px 10px -8px rgba(14,26,43,.25)}#kpd .ft{border-radius:0 0 12px 12px}' +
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

  CSS += '#kpd .h .r>.bt{order:1}#kpd .h .r>.mid{order:2}#kpd .bs .ln{flex-wrap:nowrap}#kpd .bs .ln>span{flex:none;width:132px;min-width:132px}#kpd .bs .lk{flex:1 1 auto;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 12px}#kpd .gz{margin-top:24px;display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}#kpd .gz>div{flex:1 1 420px;background:#fff;border:1px solid #E3E7EE;border-radius:12px;padding:14px 16px}#kpd .gz h2{margin:0 0 10px;font-size:17px;font-weight:700}#kpd .gz table{width:100%;border-collapse:collapse;font-size:13.5px}#kpd .gz td,#kpd .gz th{text-align:left;padding:7px 8px;border-top:1px solid #EEF1F5;vertical-align:top}#kpd .gz th{color:#5B6675;font-weight:600;width:38%}#kpd .gz .ekt th{width:auto;white-space:nowrap}#kpd .gz .ekt td{font-size:13px}' +
    '#kpd .bg{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:5px;background:#14284B;color:#fff;font-weight:700;font-size:12.5px;letter-spacing:.03em}#kpd .crp{position:relative;overflow:hidden}#kpd .crp img{position:absolute;left:0;width:100%}#kpd .kuyw{margin-top:24px}#kpd-kuy #UrunAksesuarDiv .eksecenekContainer,#kpd-kuy #UrunAksesuarDiv .mycartIcon,#kpd-kuy #UrunAksesuarDiv .productStokKodu{display:none!important}#kpd .sp .lg{grid-template-columns:auto 1fr auto 1fr;column-gap:8px}#kpd .rw.hd{font-size:13.5px;font-weight:600;letter-spacing:.01em}#kpd .rw .ac{justify-content:flex-end}#kpd .rw.hd span:last-child{text-align:right}#kpd .lw .ls{flex:1 1 auto}#kpd .lw .sp{flex:1 1 380px;max-width:640px}#kpd .rw[data-r]{padding-top:9px;padding-bottom:9px}#kpd .rw[data-r]:nth-child(even){background:#FAFBFD}#kpd .sp .ov{font-size:10.5px;background:#fff;padding:0 1px;line-height:1.1;letter-spacing:-.1px;text-align:center;box-sizing:border-box;display:none}#kpd .sp .ov.pas{color:#1f2329!important;font-weight:400}#kpd .sp .ov.v{transform:translate(-50%,-50%) rotate(-90deg)}#kpd .tw .tb{min-width:0}@media(max-width:1500px){#kpd .lw .ls{flex:1 1 auto}}#kpd .not{font-size:13px;color:#8A5300;background:#FFF6E5;border-radius:6px;padding:6px 10px;align-self:flex-start}';
  CSS += '#kpd .sp.nocz{display:none}';
  function build() {
    var m = window.productDetailModel, P = window.KTD_P; if (!m || !P || document.getElementById('kpd')) return;
    var me = null; P.forEach(function (p) { if (p[0] === m.productId) me = p; }); if (!me) return;
    var anchor = document.querySelector('.ProductDetail'); if (!anchor) return;
    var N = coz(me[2]);
    /* tablolar */
    var gen = null, olc = null, stk = null;
    [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) {
      var r0 = t.querySelector('tr'); if (!r0) return; var h0 = r0.children[0] ? r0.children[0].textContent.trim() : '';
      if (!h0 || /Taksit/i.test(r0.textContent)) return; /* v5.4: taksit tabloları ölçü tablosu sanılmasın */
      if (/^Stok Kodu/i.test(h0)) stk = t; else if (r0.children.length >= 3) { if (!olc) olc = t; } else if (!gen && t.querySelectorAll('tr').length >= 2) gen = t;
    });
    function hdAd(h) { h = h.replace(/\s*\(boy seçenekleri\)/i, '').replace(/\s*\(mm\)/i, '').trim(); if (/Tarama Kafası/i.test(me[2])) { var t0 = h.match(/\s([A-Za-z]\d?)$/); if (t0) return t0[1]; } var mm = h.match(/\(([A-Za-z]\d?)\)$/); if (mm) return mm[1]; if (/^Sıkma Aralığı/i.test(h)) return 'Sıkma'; if (/^Pens Ölçüsü/i.test(h)) return 'Pens'; if (/^Tutucu Boyu/i.test(h)) return 'L'; if (/\bf1$/.test(h)) return 'f1'; if (/^Şaft Çapı/i.test(h)) return 'D1'; if (/^(Sıkma|Göbek) Çapı/i.test(h)) return 'd'; if (/^Vida Ölçüsü/i.test(h)) return 'Vida'; if (/^(Uyumlu )?Uç( Ölçüsü)?$/i.test(h)) return 'Uç'; if (/^Ağırlık/i.test(h)) return 'kg'; return h; }
    var Dh = [], Dr = {}, Dk = [], AD = {};
    if (olc) {
      [].forEach.call(olc.querySelectorAll('tr'), function (tr, i) { var v = [].map.call(tr.children, function (x) { return x.textContent.trim(); }); if (!i) { Dh = v.map(hdAd); return; } if (v[0]) { Dr[nk(v[0])] = v; Dk.push(nk(v[0])); } });
      Dh.forEach(function (h, j) { if (j && Dh.indexOf('d') < 0 && /^d1\b/i.test(h) && /sıkma|göbek/i.test(h)) { Dh[j] = 'd'; AD.d = 'd1'; } }); /* v5.5: "d1 sıkma çapı" sütunu = d (tekrar eden d sütunu olmasın) */
    }
    /* v5.6: BMT — genel tablo "Taret bağlantısı", ölçüler "kod | C 60 · D 96,5 …" (paketli), ortak ölçüler ayrı satır */
    var PK = [], SAB = {};
    if (N.t === 'bmt' || N.t === 'av') {
      if (N.t === 'bmt') gen = null; olc = null; Dh = []; Dr = {}; Dk = [];
      [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) { var r0 = t.querySelector('tr'); if (!r0 || r0.children.length < 2) return; var h0 = r0.children[0].textContent.trim(), c1 = r0.children[1].textContent.trim();
        if (/^Taret bağlantısı/i.test(h0)) { gen = t; return; }
        if (r0.children.length === 2 && /^(Ø?[A-Z][A-Za-z]?\d?(?:min|max)?)\s+\d/.test(c1) && /^[A-Z0-9]+-[A-Z0-9-]+$/i.test(h0)) [].forEach.call(t.querySelectorAll('tr'), function (tr) { var c = tr.children; if (c.length < 2) return; var k0 = c[0].textContent.trim(), tx = c[1].textContent, o = {}, ord = []; tx.replace(/(Ø?[A-Z][A-Za-z]?\d?(?:min|max)?)\s+(\d+(?:,\d+)?)/g, function (_, a, b) { if (!(a in o)) { o[a] = b; ord.push(a); } }); var kg = (tx.match(/(\d+(?:,\d+)?)\s*kg/) || [])[1]; if (kg) { o.kg = kg; ord.push('kg'); } if (/^Ortak/i.test(k0)) SAB = o; else PK.push({ k: k0, o: o, ord: ord }); }); });
      if (PK.length) { var LT = []; PK.forEach(function (p) { p.ord.forEach(function (l) { if (LT.indexOf(l) < 0) LT.push(l); }); }); if (LT.indexOf('kg') >= 0) { LT.splice(LT.indexOf('kg'), 1); LT.push('kg'); } Dh = ['Kod'].concat(LT);
        PK.forEach(function (p) { var ps = p.k.split('-'), pn = (p.k.match(/ER\s?(\d+)/i) || [])[1] || '', hy = ps.length >= 4 && /^\d+$/.test(ps[2]) ? ps[2] : ''; var key = N.t === 'av' ? 'k:' + p.k : nk((pn ? 'ER ' + pn : '') + hy); var row = [p.k].concat(LT.map(function (l) { return p.o[l] || '–'; })); p.row = row; if (!Dr[key]) { Dr[key] = row; Dk.push(key); } }); }
    }
    function ad(k) { return AD[k] || k; }
    /* varyasyonlar */
    var VD = {}; (m.productVariantData || []).forEach(function (v) { (VD[v.urunID] = VD[v.urunID] || []).push(v); });
    function tipKisa(t) { if (N.t === 'av' && /Bara Boyu/i.test(t)) return 'Bara Boyu'; if (N.t === 'bmt') { if (/Merkez Yüksekliği/i.test(t)) return N.statik ? 'H' : 'C'; if (/Tutucu Boyu/i.test(t)) return 'G'; } return /Sıkma Çapı|Göbek Çapı/i.test(t) ? 'd' : /Boy/i.test(t) ? 'L' : /Pens/i.test(t) ? 'Pens' : /Vida/i.test(t) ? 'Vida' : /Uç/i.test(t) ? 'Uç' : t; }
    var ilkTip = '';
    var hasD = Dh.indexOf('d') > 0;
    var kol = [];
    var rows = (m.products || []).filter(function (p) { return p.aktif !== false; }).map(function (p) {
      var vs = (VD[p.id] || []).slice().sort(function (a, b) { return a.ekSecenekTipiSira - b.ekSecenekTipiSira; });
      if (!ilkTip && vs[0]) ilkTip = vs[0].ekSecenekTipiTanim;
      var vv = vs.map(function (x) { return String(x.tanim).trim(); });
      var key = nk(vv.join('')), d = Dr[key], pre = false;
      if (!d) { var best = ''; Dk.forEach(function (k) { if (k && key.indexOf(k) === 0 && k.length > best.length) best = k; }); if (best) { d = Dr[best]; pre = true; } }
      if (!d && (N.t === 'bmt' || N.t === 'av') && PK.length) { var vn = vv.map(sayi).filter(function (x) { return x > 0; }); var cand = PK.filter(function (p) { var cn = (p.k.match(/\d+(?:[.,]\d+)?/g) || []).map(sayi); return vn.length && vn.every(function (x) { return cn.indexOf(x) >= 0; }); }); if (cand.length === 1) d = cand[0].row; }
      if (!d && (N.t === 'bmt' || N.t === 'av') && Dk.length === 1) d = Dr[Dk[0]];
      if (!d && hasD && vv.length === 1) { var jd = Dh.indexOf('d'), dv = sayi(vv[0]), cd = Dk.filter(function (k) { return dv > 0 && sayi(Dr[k][jd]) === dv; }); if (cd.length === 1) d = Dr[cd[0]]; } /* v5.4: tek varyasyon (d) + ölçü satırı "Ø3 · 120 mm" ise d sütunundan eşle */
      var pr = (p.indirimliFiyati > 0 && p.indirimliFiyati < p.satisFiyati) ? p.indirimliFiyati : p.satisFiyati;
      return { id: p.id, kod: p.stokKodu, vv: vv, vt: vs.map(function (x) { return x.ekSecenekTipiTanim; }), d: d, pre: pre, gun: (p.tahminiTeslimSuresiGoster !== false && p.tahminiTeslimSuresi > 0) ? p.tahminiTeslimSuresi : '', fiyat: pr > 0 && window.KTEKLIF === false ? pr : 0, tlf: pr > 0 && window.KTEKLIF === false && p.satisFiyati > 0 ? (p.urunSepetFiyati || 0) * pr / p.satisFiyati : 0, kd: (p.urunAdediKademeDeger > 1 ? p.urunAdediKademeDeger : 1), adet: (p.urunAdediMinimumDeger > 1 ? p.urunAdediMinimumDeger : 1), sepette: false, teklif: false };
    });
    if (!rows.length) return;
    var ilkH = hasD ? 'd' : tipKisa(ilkTip || '');
    function ilkDeger(r) { var v = r.vv[0] || ''; if (ilkH === 'd' || /Çapı$/.test(ilkH)) { var n = String(v).replace(/\s*mm$/i, '').trim(); return /^[Øø]/.test(n) ? n : (/^\d/.test(n) ? 'Ø' + n : n); } return v.replace(/\s*mm$/i, '').replace(/^ER\s+/, 'ER '); }
    var useD = rows.some(function (r) { return r.d; });
    if (useD) { kol = [ilkH]; Dh.slice(1).forEach(function (h) { if (h !== 'd' && h !== ilkH) kol.push(h); }); if (kol.indexOf('L') < 0 && rows[0].vv.length > 1 && N.t !== 'bmt') kol.splice(1, 0, 'L'); }
    var SK = {}, Sh = []; if (stk) [].forEach.call(stk.querySelectorAll('tr'), function (tr, i) { var v = [].map.call(tr.children, function (x) { return x.textContent.trim(); }); if (!i) Sh = v.map(hdAd); else SK[v[0]] = v; });
    var useS = !useD && Sh.length >= 4 && rows.some(function (r) { return SK[r.kod]; });
    if (useS) kol = Sh.slice(1);
    else if (!useD) { kol = [ilkH]; (rows[0].vt || []).slice(1).forEach(function (t) { kol.push(tipKisa(t)); }); }
    rows.forEach(function (r) {
      var v = [ilkDeger(r)];
      kol.slice(1).forEach(function (h) {
        var val = '–';
        if (useD && r.d) { var j = Dh.indexOf(h); if (j > 0) val = r.d[j]; }
        if (h === 'L' && (val === '–' || r.pre || /[\/,]/.test(val))) { var lv = r.vv[1] || ''; if (lv) val = lv.replace(/\s*mm$/i, ''); }
        if (!useD) { var k2 = kol.indexOf(h); var tv = r.vv[k2] || '–'; val = tv.replace(/\s*mm$/i, ''); }
        v.push(val);
      });
      if (useS) { var sr = SK[r.kod]; v = sr ? sr.slice(1) : [ilkDeger(r)].concat(kol.slice(1).map(function () { return '–'; })); }
      r.v = v; r.grp = v[0];
    });
    rows.sort(function (a, b) { return (sayi(a.v[0]) - sayi(b.v[0])) || (sayi(a.v[1]) - sayi(b.v[1])); });
    var gruplar = []; rows.forEach(function (r) { if (r.grp && gruplar.indexOf(r.grp) < 0) gruplar.push(r.grp); });
    /* metinler */
    var genR = {}; if (gen) [].forEach.call(gen.querySelectorAll('tr'), function (tr) { var c2 = tr.children; if (c2.length >= 2) genR[c2[0].textContent.trim()] = c2[1].textContent.trim(); });
    var bag = genR['Taret bağlantısı'] || genR['Bağlantı'] || genR['Konik bağlantı'] || BAGM[N.c] || N.c;
    var nums = gruplar.map(sayi).filter(function (x) { return x > 0; });
    var mn = nums.length ? Math.min.apply(0, nums) : 0, mx = nums.length ? Math.max.apply(0, nums) : 0;
    function fmt(x) { return String(x).replace('.', ','); }
    var pre0 = String(gruplar[0] || '').replace(/[\d.,\s]+$/, '');
    var aralik = nums.length ? pre0 + fmt(mn) + (mx > mn ? ' – ' + pre0 + fmt(mx) : '') : '';
    var SUF = { d: /Göbek/i.test(ilkTip) ? 'mm göbek' : 'mm sıkma', Pens: 'pens', Vida: 'vida' };
    if (/Çapı$/.test(ilkH)) SUF[ilkH] = 'mm ' + ilkH.replace(/\s*Çapı$/, '').toLocaleLowerCase('tr-TR');
    var bagAlt = aralik ? aralik + ' ' + (SUF[ilkH] || '') : '';
    if (ilkH === 'Uç' || N.kat) { var uq = []; rows.forEach(function (r) { var u = String(r.v[0] || '').trim(); if (u && u !== '–' && uq.indexOf(u) < 0) uq.push(u); }); bagAlt = N.t === 'kat' && uq.length && ilkH === 'Uç' ? 'Uç: ' + uq.slice(0, 2).join(' / ') + (uq.length > 2 ? ' …' : '') : ''; }
    var r2 = nums.length ? (pre0 || (ilkH === 'd' ? 'Ø' : '')) + fmt(mn) + (mx > mn ? '–' + fmt(mx) : '') : '';
    var sik = ''; var js = kol.indexOf('Sıkma'); if (js > 0) { var a = 1e9, b = 0; rows.forEach(function (r) { var p2 = String(r.v[js]).split(/[–-]/).map(sayi); if (p2[0] && p2[0] < a) a = p2[0]; if (p2[1] && p2[1] > b) b = p2[1]; }); if (b) sik = 'Ø' + fmt(a) + '–' + fmt(b); }
    var CUM = {
      er: 'DIN 6499 ER pensle ' + (sik ? sik + ' mm ' : '') + 'sap bağlar', mini: 'ER mini pensle ' + (sik ? sik + ' mm ' : '') + 'küçük çaplı sapları bağlar',
      hid: r2 + ' mm h6 saplı takımları hidrolik basınçla hassas bağlar', sh: 'Isıyla sıkma ile ' + r2 + ' mm h6 saplı takımları rijit ve düşük salgıyla bağlar',
      shs: 'İnce gövdesiyle ' + r2 + ' mm h6 saplı takımları dar alanlarda ısıyla sıkar', shk: 'Isıyla sıkma ile ' + r2 + ' mm h6 sapları bağlar; kesme sıvısını kesici ağza yönlendirir',
      wel: r2 + ' mm Weldon (yan düzlemli) saplı takımları yan vidayla sağlam bağlar', bil: 'Bilyalı pens sistemiyle ' + (r2 ? r2 + ' ' : '') + 'sapları yüksek sıkma kuvvetiyle bağlar',
      mal: r2 + ' mm göbek çaplı alın ve kanal frezelerini bağlar', vid: (r2 ? r2 + ' ' : '') + 'vidalı (yuvalı) frezeleri bağlar'
    };
    var ac = 'İşleme merkezleri için ' + N.tKucuk + '. ' + (CUM[N.t] || '').replace(/^\s+/, '');
    var ops = genR['Uygun operasyonlar'] || ''; if (ops) { ops = ops.charAt(0).toLocaleLowerCase('tr-TR') + ops.slice(1); if ((ac + '; ' + ops + ' için.').length <= 150) ac += '; ' + ops + ' için.'; else ac += '.'; } else ac += '.';
    if (ac.length > 165) ac = 'İşleme merkezleri için ' + N.tKucuk + '. ' + (CUM[N.t] || '') + '.';
    if (/Tarama Kafası/i.test(N.ad || '')) { var ucT = (N.ad.match(/\b(SEET|SEKT|APMT|APKT|SDMT|ONMU|XNMU|RDMT|ROMT)(\s+\w+)?/) || [])[0] || ''; ac = (/90°/.test(N.ad) ? '90° ' : /45°/.test(N.ad) ? '45° ' : '') + (/Saplı/i.test(N.ad) ? 'saplı ' : '') + 'tarama kafası.' + (ucT ? ' ' + ucT + ' uçlarla kullanılır.' : ''); ac = ac.charAt(0).toLocaleUpperCase('tr-TR') + ac.slice(1); }
    ac = ac.replace(/\.\s*\.$/, '.');
    if (N.t === 'kat') { var uq2 = []; rows.forEach(function (r) { var u = ilkH === 'Uç' ? String(r.v[0] || '').trim() : ''; if (u && u !== '–' && uq2.indexOf(u) < 0) uq2.push(u); });
      ac = ((N.aci ? N.aci + ' ' : '') + (N.yon ? N.yon.toLocaleLowerCase('tr-TR') + ' ' : '') + N.tKucuk + (N.kod ? ' (' + N.kod + ')' : '') + '.' + (N.hp ? ' Yüksek basınçlı (HP) iç soğutmalı.' : '') + (uq2.length ? ' ' + uq2.slice(0, 2).join(' / ') + ' uçlarla kullanılır.' : '')); ac = ac.charAt(0).toLocaleUpperCase('tr-TR') + ac.slice(1);
      if (ac.length > 165) ac = ac.replace(/ \([A-Z]+\)/, ''); }
    if (N.t === 'kat') { /* v4.4: kater tablosu — ilk sütun kater kısa adı, ayrı "Uyumlu uç" sütunu, tek varyasyonda ölçüler genel tablodan */
      var iu = kol.indexOf('Uç'), kisa = String(N.c).replace(/^Capto\s*/, '').replace(/^HSK-/, '') + (N.kod ? ' ' + N.kod : '');
      var ek = [], ekv = [];
      if (kol.length <= 1 && rows.length === 1) [['f1', /\(f1\)/i], ['l1', /\(l1\)/i], ['Dm', /\(Dm\)/], ['kg', /^Ağırlık/i]].forEach(function (e) { var key = Object.keys(genR).filter(function (k) { return e[1].test(k); })[0]; if (key) { ek.push(e[0]); ekv.push(String(genR[key]).replace(/\s*(mm|kg)\s*$/i, '').trim()); } });
      var yk = ['Kater'].concat(iu >= 0 ? ['Uyumlu uç'] : []).concat(kol.filter(function (k, j) { return j !== iu; })).concat(ek);
      rows.forEach(function (r) { var u = iu >= 0 ? r.v[iu] : ''; if (iu >= 0) r.grp = u; r.v = [kisa].concat(iu >= 0 ? [u] : []).concat(r.v.filter(function (x, j) { return j !== iu; })).concat(ekv); });
      kol = yk;
    }
    if (N.t === 'av') { var tip1 = N.ad.replace(/\s*(Sağ|Sol)\s*$/, '').replace(/^Antivibrasyon\s+/i, '');
      if (N.bas) { var kr1 = String(genR['Yaklaşma açısı (Kr)'] || '').trim(), uu1 = String(genR['Uyumlu uç formu'] || '').replace(/\s*\(.*$/, '').trim(), dd1 = String(genR['Başlık / bara çapı'] || '').trim(); ac = (kr1 ? kr1 + ' yaklaşma açılı ' : '') + (N.yon ? N.yon.toLocaleLowerCase('tr-TR') + ' ' : '') + 'değiştirilebilir antivibrasyon başlığı.' + (dd1 ? ' ' + dd1 + ' baralar için.' : '') + (uu1 ? ' Uç: ' + uu1 + '.' : ''); }
      else { var bb1 = String(genR['Başlık bağlantısı'] || '').trim(), so1 = String(genR['Soğutma'] || '').trim(); ac = 'Titreşim sönümlü (antivibrasyon) ' + tip1.replace(/Ø[\d\/Ø]+\s*/, '').trim().toLocaleLowerCase('tr-TR') + (N.yon ? ', ' + N.yon.toLocaleLowerCase('tr-TR') : '') + '.' + (bb1 ? ' Başlık bağlantısı: ' + bb1 + '.' : '') + (so1 ? ' Soğutma ' + so1 + '.' : ''); }
      ac = ac.charAt(0).toLocaleUpperCase('tr-TR') + ac.slice(1); }
    if (N.t === 'bmt') { var dv0 = String(genR['Maks. devir'] || '').split('·')[0].trim(), tk0 = String(genR['Çıkış torku'] || '').trim(); var tip0 = N.ad.replace(/^(Takisawa|Tsugami|Mazak)\s+/i, ''); ac = N.c + ' taretli CNC torna tezgâhları için ' + tip0.toLocaleLowerCase('tr-TR') + '.' + ((dv0 || tk0) ? ' ' + [dv0 ? 'Maks. ' + dv0 : '', tk0 ? tk0 + ' tork' : ''].filter(Boolean).join(' · ') + '.' : ''); if (/-dis-sikma/.test(location.pathname)) bagAlt += (bagAlt ? ' · ' : '') + 'dış sıkma'; else if (/-ic-sikma/.test(location.pathname)) bagAlt += (bagAlt ? ' · ' : '') + 'iç sıkma'; var mk0 = (N.ad.match(/^(Takisawa|Tsugami|Mazak)\b/i) || [])[1]; if (mk0) ac = mk0 + ' ' + ac; }
    if (N.t === 'adp') ac = 'Kare saplı torna katerlerini bağlamak için ' + N.tKucuk + '.';
    /* başka seçenekler */
    var L2 = P.map(function (p) { var n = coz(p[2]); return { id: p[0], u: '/' + p[1], c: n.c, s: n.s, t: n.t, tAd: n.tAd }; });
    var bc = CONNS.map(function (c) { var f = L2.filter(function (x) { return x.c === c && x.t === N.t && x.s === N.s && x.id !== m.productId; })[0]; return f ? [c, f.u] : null; }).filter(Boolean);
    var bt = TSIRA.map(function (t) { var f = L2.filter(function (x) { return x.c === N.c && x.t === t && x.s === N.s && x.id !== m.productId && t !== N.t; })[0]; return f ? [f.tAd, f.u] : null; }).filter(Boolean).slice(0, 4);
    var tw = L2.filter(function (x) { return x.c === N.c && x.t === N.t && x.s && x.s !== N.s; })[0];
    var L3 = P.map(function (p) { var n = coz(p[2]); n.id = p[0]; n.u = '/' + p[1]; return n; }); var el = null;
    if (N.kat) {
      var govde = function (x) { return x.ad.replace(/^\S+\s*/, ''); };
      bc = CONNS.map(function (c) { var f = L3.filter(function (x) { return x.c === c && c !== N.c && x.t === N.t && x.kod === N.kod && govde(x) === govde(N); })[0] || L3.filter(function (x) { return x.c === c && c !== N.c && x.t === N.t && x.kod === N.kod; })[0]; return f ? [c, f.u] : null; }).filter(Boolean);
      el = N.t === 'kat' && N.yon ? L3.filter(function (x) { return x.c === N.c && x.t === 'kat' && x.kok === N.kok && x.yon && x.yon !== N.yon && x.s === N.s; })[0] : null;
      bt = L3.filter(function (x) { return x.c === N.c && x.t === N.t && x.id !== m.productId && x.s === N.s && x.grp === N.grp && x.yon === N.yon && x.kok !== N.kok; }).slice(0, 4).map(function (x) { return [x.kod || x.ad, x.u]; });
      var sk = (N.s || 'CORE'); tw = L3.filter(function (x) { return x.c === N.c && x.t === N.t && x.kod === N.kod && govde(x) === govde(N) && (x.s || 'CORE') !== sk; })[0] || null;
      if (tw && !tw.s) tw = { s: 'CORE', u: tw.u };
    }
    if (N.t === 'bmt') { bc = []; bt = []; tw = null; el = null;
      var ic0 = /-ic-sikma/.test(location.pathname), dis0 = /-dis-sikma/.test(location.pathname); var BL = L3.filter(function (x) { return x.t === 'bmt' && x.id !== m.productId; });
      var ikz = BL.filter(function (x) { return x.c === N.c && x.ad === N.ad && (ic0 ? /-dis-sikma/.test(x.u) : dis0 ? /-ic-sikma/.test(x.u) : false); })[0];
      var bsz = []; BL.forEach(function (x) { if (x.ad === N.ad && x.c !== N.c && !bsz.some(function (y) { return y[0] === x.c; }) && (!ic0 && !dis0 || (ic0 ? /-ic-sikma/.test(x.u) : /-dis-sikma/.test(x.u)) || !/-(ic|dis)-sikma/.test(x.u))) bsz.push([x.c, x.u]); }); bsz.sort(function (a, b) { return sayi(a[0]) - sayi(b[0]); });
      var btp = []; BL.forEach(function (x) { var lb = x.ad.replace(/\s*(Canlı Takım|Kater|Tutucu)$/i, '').replace(/^Statik\s+/i, ''); if (x.c === N.c && x.ad !== N.ad && x.statik === N.statik && !btp.some(function (y) { return y[0] === lb; })) btp.push([lb, x.u]); });
      var sat0 = []; if (ikz) sat0.push(['Sıkma tipi:', [[ic0 ? 'Dış sıkma' : 'İç sıkma', ikz.u]]]); if (bsz.length) sat0.push(['Farklı BMT ölçüsü:', bsz]); if (btp.length) sat0.push([N.statik ? 'Diğer statik takımlar:' : 'Diğer canlı takımlar:', btp.slice(0, 6)]); }
    if (N.t === 'av') { bc = []; bt = []; tw = null; el = null; var AL = L3.filter(function (x) { return x.t === 'av' && x.id !== m.productId; }); var sa1 = [];
      var ikz1 = AL.filter(function (x) { return x.c === N.c && N.yon && x.yon && x.yon !== N.yon && x.ad.replace(/(Sağ|Sol)/, '') === N.ad.replace(/(Sağ|Sol)/, ''); })[0] || AL.filter(function (x) { return N.bas && x.bas && N.yon && x.yon && x.yon !== N.yon && x.ad.replace(/^[A-Z]{4,5}(-F)?/, '').replace(/(Sağ|Sol)/g, '') === N.ad.replace(/^[A-Z]{4,5}(-F)?/, '').replace(/(Sağ|Sol)/g, '') && (x.ad.match(/^[A-Z]{3}/) || [''])[0] === (N.ad.match(/^[A-Z]{3}/) || [''])[0]; })[0];
      if (ikz1) sa1.push([ikz1.yon === 'Sağ' ? 'Sağ el için:' : 'Sol el için:', [[ikz1.yon, ikz1.u]]]);
      if (!N.bas) { var cc1 = AL.filter(function (x) { return !x.bas && x.c !== N.c && x.ad === N.ad; })[0]; if (cc1) sa1.push(['Farklı bağlantı için:', [[cc1.c, cc1.u]]]);
        var hb = []; AL.forEach(function (x) { if (x.bas && (!N.yon || x.yon === N.yon || !/Tornalama Barası/.test(N.ad)) && !/Malafa/i.test(N.ad)) { var k1 = (x.ad.match(/^([A-Z]{4,5}(-F)?)/) || [])[1]; if (k1 && (!N.yon || x.yon === N.yon)) hb.push([k1, x.u]); } }); if (hb.length) sa1.push(['Uyumlu başlıklar:', hb.slice(0, 8)]); }
      else { var ub = AL.filter(function (x) { return !x.bas && /Tornalama Barası/.test(x.ad) && (!x.yon || x.yon === N.yon); }).map(function (x) { return [x.c + ' ' + x.ad.replace(/^Antivibrasyon Tornalama Barası\s*/, '').replace(/\s*(Sağ|Sol)\s*$/, '').trim(), x.u]; }).map(function (y) { y[0] = y[0].trim() || y[0]; return y; }); if (ub.length) sa1.push(['Uyumlu baralar:', ub]);
        var ob = []; AL.forEach(function (x) { if (x.bas && x.yon === N.yon) { var k2 = (x.ad.match(/^([A-Z]{4,5}(-F)?)/) || [])[1]; if (k2 && ob.every(function (y) { return y[0] !== k2; })) ob.push([k2, x.u]); } }); if (ob.length) sa1.push(['Diğer başlıklar:', ob]); }
    }
    var satir = []; if (N.t === 'bmt') satir = sat0; else if (N.t === 'av') satir = sa1; else if (bc.length) satir.push(['Farklı bağlantı için:', bc]); if (el) satir.push([el.yon === 'Sağ' ? 'Sağ el için:' : 'Sol el için:', [[el.kod, el.u]]]); if (bt.length) satir.push([N.kat ? 'Diğer katerler:' : 'Farklı tutucu tipi:', bt]);
    if (tw) satir.push(tw.s === 'PRO' ? ['Daha yüksek performans:', [['Aynı ürünün PRO serisi', tw.u]]] : ['Daha ekonomik:', [['Aynı ürünün CORE serisi', tw.u]]]);
    /* v5.7: kayar otomat — ölçüler ürünün kendi ölçü tablosundan (Kod ilk sütun ya da Stok kodu son sütun), satırlar stok koduyla eşlenir; tüm satırlarda aynı olan sütunlar genel özelliklere taşınır */
    var KOLJ = null;
    if (N.t === 'ko') {
      var KT = null, kIx = -1;
      [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) { if (KT) return; var r0 = t.querySelector('tr'); if (!r0 || r0.children.length < 2 || (r0.children.length === 2 && !/^Stok kodu$/i.test(r0.children[1].textContent.trim()))) return; var hs = [].map.call(r0.children, function (x) { return x.textContent.trim(); });
        if (/^(Kod|Stok Kodu)$/i.test(hs[0])) { KT = t; kIx = 0; } else if (/^Stok kodu$/i.test(hs[hs.length - 1])) { KT = t; kIx = hs.length - 1; } });
      if (!KT && N.ak) [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) { if (KT) return; var r0 = t.querySelector('tr'); if (r0 && r0.children.length === 2 && /^Stok Kodu$/i.test(r0.children[0].textContent.trim())) { KT = t; kIx = 0; } });
      var KH0 = [], KR = [];
      if (KT) [].forEach.call(KT.querySelectorAll('tr'), function (tr, i) { var v = [].map.call(tr.children, function (x) { return x.textContent.trim(); }); if (!i) KH0 = v; else if (v.length === KH0.length) KR.push(v); });
      else if ((N.ak || N.ht) && rows.length && rows[0].vt && rows[0].vt.length) { kIx = 0; KH0 = ['Stok Kodu'].concat(rows[0].vt.map(function (x) { return String(x).trim(); })); rows.forEach(function (r) { KR.push([r.kod].concat(r.vv)); }); }
      else return;
      KOLJ = {}; AD = { Dmin: 'Ø min', Dmax: 'Ø maks.' };
      /* v5.8: "Seri | ölçüler" tablosu varsa satırlara seri ölçülerini ekle (ör. ER pens D, D2, L) */
      [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) { if (t === KT) return; var tr0 = t.querySelector('tr'); if (!tr0 || tr0.children.length < 3 || /Taksit/.test(t.textContent) || !(/^Seri$/i.test(tr0.children[0].textContent.trim()) || N.ak || N.ht)) return;
        var sh = [].map.call(tr0.children, function (x) { return x.textContent.trim(); }), SR = {}; [].forEach.call(t.querySelectorAll('tr'), function (tr, i) { if (!i) return; var v = [].map.call(tr.children, function (x) { return x.textContent.trim(); }); SR[nk(v[0])] = v; });
        var SL = []; [].forEach.call(t.querySelectorAll('tr'), function (tr, i) { if (i) SL.push([].map.call(tr.children, function (x) { return x.textContent.trim(); })); });
        var es = function (a, b) { var ta = String(a).trim().split(/[\s(]+/), tb = String(b).trim().split(/[\s(]+/); if (/\(/.test(a) && /\(/.test(b) && /^[A-Za-zÇĞİÖŞÜçğıöşü]+$/.test(ta[0]) && ta[0].toLowerCase() === tb[0].toLowerCase()) return true; a = nk(a); b = nk(b); var pf = function (x, y) { return y.length >= 2 && x.indexOf(y) === 0 && !/\d/.test(x.charAt(y.length)); }; return a && b && (a === b || pf(a, b) || pf(b, a)); };
        var ex = function (a, b) { return nk(a) && nk(a) === nk(b); };
        var bul = function (r) { var best = null, bs = 0, tek = true; SL.forEach(function (s) { var sc = 0; if (r.some(function (c, j) { return j !== kIx && ex(c, s[0]); })) sc += 4; else if (r.some(function (c, j) { return j !== kIx && es(c, s[0]); })) sc += 2; if (s.length > 2 && r.some(function (c, j) { return j !== kIx && ex(c, s[1]); })) sc += 2; else if (s.length > 2 && r.some(function (c, j) { return j !== kIx && es(c, s[1]); })) sc += 1; if (sc > bs) { bs = sc; best = s; tek = true; } else if (sc && sc === bs) tek = false; }); return bs >= 2 && tek ? best : null; };
        var es0 = KR.map(bul); if (!es0.some(Boolean)) return;
        var var0 = KH0.map(function (h) { return nk(h.replace(/\s*\(.*\)\s*$/, '')); });
        sh.forEach(function (h, j) { if (!j || /\(1 mm adım\)|^Sıkma|^Seri$/i.test(h) || var0.indexOf(nk(h.replace(/\s*\(.*\)\s*$/, ''))) >= 0) return; if (sh.length > 2 && j === 1 && !/^Seri$/i.test(sh[0]) && es0.every(function (s, i) { return !s || KR[i].some(function (c) { return es(c, s[1]); }); })) return; KH0.push(h); KR.forEach(function (r, i) { var s = es0[i]; r.push(s ? s[j] : ''); }); }); });
      var hk = function (h) { var u = h.replace(/\s*\((mm|mm\/dev|m\/dk)[^)]*\)\s*$/i, '').trim(); if (/^Min\. delik Ø$/i.test(u)) { KOLJ.Dmin = 'Min. delik çapı'; return 'Dmin'; } if (/^Dmax$/i.test(u)) { KOLJ.Dmax = 'Maks. kesme çapı'; return 'Dmax'; } if (/×/.test(u)) return u;
        var mm = u.match(/^(.*?)\s*Ø?\s*\b([A-Z][A-Za-z]?\d?|d\d)$/); if (mm && mm[2] && !/^(Uç|Açı|Köşe)$/.test(mm[2])) { var k = mm[2]; var ds = mm[1].replace(/\s*Ø\s*$/, '').trim(); if (ds && !KOLJ[k]) KOLJ[k] = ds; return k; }
        if (/^R maks\.?$/i.test(u)) return 'R maks.'; return u; };
      if (N.ht) { /* v5.9: hassas taşlanmış uç — malzeme × ölçü × işlem × kesim; seçili sütunlar, kısa adlar */
        var HS = [[/Malzeme/i, 'Malzeme'], [/Ölçü/i, 'Ölçü'], [/^İşlem$/i, 'İşlem'], [/Kesim/i, 'Kesim tipi'], [/^IC\b/, 'IC'], [/^s\b/, 's'], [/^r\b/, 'r'], [/\bap\b/, 'ap'], [/\bfn\b/, 'fn'], [/^Kalite/i, 'Kalite']], ix = [kIx], nh = ['Stok Kodu'];
        HS.forEach(function (h) { var j = -1; KH0.forEach(function (x, q) { if (j < 0 && q !== kIx && h[0].test(x)) j = q; }); if (j >= 0) { ix.push(j); nh.push(h[1]); } });
        KR = KR.map(function (r) { return ix.map(function (j, q) { var v = r[j] || ''; return nh[q] === 'Kalite' ? v.split(/\s+[–-]\s+|\s*\(/)[0] : v; }); }); KH0 = nh; kIx = 0;
        var MO = []; (m.productVariantData || []).forEach(function (v) { if (/Malzeme/i.test(v.ekSecenekTipiTanim) && MO.indexOf(String(v.tanim).trim()) < 0) MO.push(String(v.tanim).trim()); }); var oi = function (a) { var i = MO.indexOf(a); return i < 0 ? 99 : i; };
        var ri = nh.indexOf('r'), bo = function (x) { return String(x).trim().split(/\s+/).slice(0, 2).join(' '); };
        KR.sort(function (a, b) { return (oi(a[1]) - oi(b[1])) || bo(a[2]).localeCompare(bo(b[2]), 'tr', { numeric: true }) || (ri > 0 ? sayi(a[ri]) - sayi(b[ri]) : 0) || String(a[3]).localeCompare(String(b[3]), 'tr') || String(a[4]).localeCompare(String(b[4]), 'tr'); });
        KOLJ.IC = 'Yazılı daire çapı'; KOLJ.s = 'Kalınlık'; KOLJ.r = 'Köşe radyüsü';
        /* v5.9d: tablo dar — malzeme filtrede (kaliteyle), ap/fn/kalite tabloda değil "Kesme verileri"nde */
        var im = nh.indexOf('Malzeme'), ik = nh.indexOf('Kalite'), ike = nh.indexOf('Kesim tipi'); N.flab = {}; if (im > 0 && ik > 0) KR.forEach(function (r) { if (r[ik]) N.flab[r[im]] = r[im] + ' · ' + r[ik]; });
        var tut = nh.map(function (h, q) { return ['ap', 'fn', 'Kalite'].indexOf(h) < 0 ? q : -1; }).filter(function (q) { return q >= 0; });
        KR = KR.map(function (r) { return tut.map(function (q) { var v = r[q]; return q === ike ? String(v).replace(/\s+kesim$/i, '') : v; }); }); KH0 = tut.map(function (q) { return nh[q] === 'Kesim tipi' ? 'Kesim' : nh[q]; });
        N.ekT = []; [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani table'), function (t) { var r0 = t.querySelector('tr'); if (!r0 || r0.children.length < 3 || /Taksit/.test(t.textContent)) return; var h0 = r0.children[0].textContent.trim(); if (!/^(İşlem|Kesim tipi|Malzeme)$/i.test(h0)) return; N.ekT.push([/^İşlem/i.test(h0) ? 'İşlem ve kesme verileri' : /^Kesim/i.test(h0) ? 'Kesim tipi' : 'Malzeme ve kalite', [].map.call(t.querySelectorAll('tr'), function (tr) { return [].map.call(tr.children, function (x) { return x.textContent.trim(); }); })]); });
      }
      var KK = KH0.map(hk), keep = [], sabit = [];
      KK.forEach(function (k, j) { if (j === kIx) return; var vs = KR.map(function (r) { return r[j]; }); var ayni = KR.length > 1 && vs.every(function (x) { return x === vs[0]; }); if (ayni && !/^(Dmin|Dmax|[A-Z][A-Za-z]?\d?|d\d|R maks\.)$/.test(k) && !(N.ht && /^(IC|s|r)$/.test(k))) sabit.push([KH0[j].replace(/\s*\(mm\)\s*$/i, ''), vs[0]]); else keep.push(j); });
      var byK = {}; KR.forEach(function (r, i) { byK[nk(r[kIx])] = i; });
      var used = {}, nr = [];
      rows.forEach(function (r) { var i = byK[nk(r.kod)]; if (i == null) return; used[i] = 1; r.v = keep.map(function (j) { var x = KR[i][j]; return x === '' ? '–' : x; }); r.ix = i; nr.push(r); });
      if (nr.length) {
        nr.sort(function (a, b) { return a.ix - b.ix; });
        kol = keep.map(function (j) { return KK[j]; });
        var gi = -1; for (var q = 0; q < keep.length && q < 3; q++) { var dq = []; nr.forEach(function (r) { var g = String(r.v[q] || '').trim(); if (g && g !== '–' && dq.indexOf(g) < 0) dq.push(g); }); if (dq.length >= 2 && dq.length <= 8) { gi = q; break; } }
        var gv = []; nr.forEach(function (r) { var g = gi >= 0 ? String(r.v[gi] || '').trim() : ''; r.grp = g; if (g && gv.indexOf(g) < 0) gv.push(g); });
        if (gv.length < 2 || gv.length > 8) nr.forEach(function (r) { r.grp = ''; });
        rows.length = 0; nr.forEach(function (r) { rows.push(r); });
        gruplar = gv.length >= 2 && gv.length <= 8 ? gv : [];
        kol.forEach(function (k, j) { var h0 = KH0[keep[j]].replace(/\s*\([^)]*\)\s*$/, '').trim(); if (k !== h0 && !KOLJ[k] && h0.toLowerCase() !== String(k).toLowerCase()) KOLJ[k] = h0; });
        if (N.ht && kol[0] === 'Malzeme' && gruplar.length) { kol.shift(); rows.forEach(function (r) { r.v.shift(); }); }
        if (sabit.length && gen) { var gc = gen.cloneNode(true), tb0 = gc.querySelector('tbody') || gc; var gvar = {}; [].forEach.call(gc.querySelectorAll('tr'), function (x) { if (x.children[0]) gvar[x.children[0].textContent.trim().toLowerCase()] = 1; }); sabit.forEach(function (s) { if (gvar[String(s[0]).trim().toLowerCase()]) return; var tr = document.createElement('tr'); tr.innerHTML = '<td></td><td></td>'; tr.children[0].textContent = s[0]; tr.children[1].textContent = s[1]; tb0.appendChild(tr); }); gen = gc; }
      }
      var oy = document.querySelector('#divOnyazi .left_line') || document.querySelector('#divOnyazi') || document.querySelector('.productOnYazi'), sd = [];
      if (oy) { var ps = oy.querySelectorAll('p'); sd = (ps.length ? [].map.call(ps, function (p) { return p.textContent; }) : oy.innerText.split(/\n+/)).map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(Boolean); }
      if (!sd.length) sd = String(m.productShortDescription || '').replace(/<[^>]+>/g, '\n').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
      bag = ''; bagAlt = sd.length > 1 ? sd[0] : ''; ac = sd.length > 1 ? sd.slice(1).join(' ') : (sd[0] || '');
      /* başka seçenekler */
      var KL = P.map(function (p) { var n = coz(p[2]); n.id = p[0]; n.u = '/' + p[1]; n.nm = p[2]; return n; }).filter(function (x) { return x.t === 'ko' && x.id !== m.productId; });
      var sog = function (s) { return s.replace(/\s*–\s*(Paslanmaz \/ Titanyum|Çok Amaçlı)\s*$/, '').replace(/\b(IC\d?)\b/g, '').replace(/İçten Soğutmalı|İç Soğutmalı|Soğutmasız/gi, '').replace(/[–\s]+/g, ' ').trim(); };
      var sogAd = function (s) { var a = (s.match(/\b(IC\d)\b/) || [])[1]; return /İç(ten)? Soğutmalı/i.test(s) ? (a ? a + ' (iç soğutmalı)' : 'İç soğutmalı') : 'Soğutmasız'; };
      var kal = function (s) { return /Çok Amaçlı\s*$/.test(s) ? 'Çok amaçlı' : /Paslanmaz \/ Titanyum\s*$/.test(s) ? 'Paslanmaz / titanyum' : ''; };
      var me0 = String(m.productName), sat = [];
      var s1 = KL.filter(function (x) { return sog(x.nm) === sog(me0) && sogAd(x.nm) !== sogAd(me0) && kal(x.nm) === kal(me0); }).map(function (x) { return [sogAd(x.nm), x.u]; });
      if (s1.length) sat.push(['Soğutma:', s1]);
      var tersK = function (k) { return k.replace(/([RL])$/, function (c) { return c === 'R' ? 'L' : 'R'; }); };
      var e1 = N.yon ? KL.filter(function (x) { return x.yon && x.yon !== N.yon && x.nm.replace(/Sağ|Sol/, '').replace(/^\S+/, '') === me0.replace(/Sağ|Sol/, '').replace(/^\S+/, '') && (x.kod === tersK(N.kod) || x.seri && x.seri === N.seri) && sogAd(x.nm) === sogAd(me0); })[0] : null;
      if (e1) sat.push([e1.yon === 'Sağ' ? 'Sağ el için:' : 'Sol el için:', [[e1.kod, e1.u]]]);
      var q1 = KL.filter(function (x) { return kal(me0) && kal(x.nm) && kal(x.nm) !== kal(me0) && x.nm.replace(/\s*–\s*[^–]+$/, '') === me0.replace(/\s*–\s*[^–]+$/, ''); })[0];
      if (q1) sat.push(['Kalite:', [[kal(q1.nm), q1.u]]]);
      if (N.ht) {
        var ut = String(genR['Uyumlu tutucular'] || ''), uk = []; (ut.match(/\b[A-Z]{5}(\/[RL])?\b/g) || []).forEach(function (c) { var b = c.replace(/\/[RL]$/, ''); if (uk.indexOf(b) < 0) uk.push(b); if (/\/L$/.test(c)) { var l = b.replace(/R$/, 'L'); if (uk.indexOf(l) < 0) uk.push(l); } });
        var ul = []; uk.forEach(function (c) { var x = KL.filter(function (y) { return y.kod === c && /Kater/i.test(y.nm) && !/Başlığı/i.test(y.nm); })[0]; if (x) ul.push([c, x.u]); }); if (ul.length) sat.push(['Uyumlu katerler:', ul.slice(0, 10)]);
        var hu = KL.filter(function (x) { return x.ht; }).map(function (x) { return [x.nm.replace(/\s*Kayar Otomat Torna Ucu/i, '').replace(/\s*\((R)\)/, ''), x.u]; }); if (hu.length) sat.push(['Diğer uçlar:', hu]);
      } else if (N.ak) {
        var tw1 = KL.filter(function (x) { return x.ak && x.nm !== me0 && x.nm.replace(/\bAA? Sınıfı/, '') === me0.replace(/\bAA? Sınıfı/, ''); })[0];
        if (tw1) sat.push(['Hassasiyet:', [[(tw1.nm.match(/\bAA? Sınıfı/) || [''])[0].replace('Sınıfı', 'sınıfı'), tw1.u]]]);
        var sz1 = KL.filter(function (x) { return x.ak && x.nm !== me0 && x.nm.replace(/Sızdırmaz /, '') === me0.replace(/Sızdırmaz /, ''); })[0];
        if (sz1) sat.push(['Pens tipi:', [[/Sızdırmaz/.test(sz1.nm) ? 'Sızdırmaz (iç soğutmalı)' : 'Standart', sz1.u]]]);
        var bg1 = KL.filter(function (x) { return x.ak && x.nm !== me0 && /^BT\d0/.test(me0) && x.nm.replace(/^BT\d0/, '') === me0.replace(/^BT\d0/, ''); }); if (bg1.length) sat.push(['Farklı bağlantı:', bg1.map(function (x) { return [x.nm.match(/^BT\d0/)[0], x.u]; })]);
        var ak2 = []; KL.forEach(function (x) { if (x.ak && x !== tw1 && x !== sz1 && bg1.indexOf(x) < 0 && ak2.length < 8) ak2.push([x.nm.replace(/\s*\(.*\)\s*$/, ''), x.u]); }); if (ak2.length) sat.push(['Diğer aksesuarlar:', ak2]);
      } else if (N.seri) {
        var ayn = KL.filter(function (x) { return x.seri === N.seri && !kal(x.nm) === !kal(me0) && (kal(me0) ? kal(x.nm) === kal(me0) || x.tut : true); });
        var tutL = ayn.filter(function (x) { return x.tut; }), ucL = ayn.filter(function (x) { return !x.tut; });
        var ilk = function (L) { var o = []; L.forEach(function (x) { var k = x.kod + (/IC\d?\b/.test(x.nm) ? ' ' + (x.nm.match(/\b(IC\d?)\b/) || [])[1] : ''); if (o.every(function (y) { return y[0] !== k; })) o.push([k, x.u]); }); return o; };
        if (N.tut) { var u1 = ilk(ucL); if (u1.length) sat.push([N.seri === 'KSB' ? 'Uyumlu takımlar:' : 'Uyumlu uçlar:', u1.slice(0, 10)]); var t1 = ilk(tutL.filter(function (x) { return x.kod !== N.kod; })); if (t1.length) sat.push(['Diğer tutucular:', t1.slice(0, 6)]); }
        else { var t2 = ilk(tutL); if (t2.length) sat.push(['Uyumlu tutucular:', t2.slice(0, 6)]); var u2 = ilk(ucL.filter(function (x) { return x.kod !== N.kod && sogAd(x.nm) === sogAd(me0); })); if (u2.length) sat.push([N.seri === 'KSB' ? 'Diğer takımlar:' : 'Diğer uçlar:', u2.slice(0, 10)]); }
      } else {
        var sinif = function (s) { return s.replace(/^\S+\s+[\d,]+°\s*/, '').replace(/^(Sağ|Sol|Merkezli)\s+/, '').replace(/\s*–\s*(İç Soğutmalı|Soğutmasız)/, ''); };
        var hd0 = /Hızlı Değiştirme/i.test(me0);
        if (hd0) { var gv0 = KL.filter(function (x) { return /Modüler Gövde/i.test(x.nm) && (/Modüler Gövde/i.test(me0) ? sogAd(x.nm) !== sogAd(me0) : sogAd(x.nm) === sogAd(me0)); }).map(function (x) { return [/Modüler Gövde/i.test(me0) ? sogAd(x.nm) : 'Modüler gövde', x.u]; }); if (gv0.length && !/Modüler Gövde/i.test(me0)) sat.push(['Uyumlu gövde:', gv0]); }
        var dk = []; KL.forEach(function (x) { if (sinif(x.nm) === sinif(me0) && x.kod !== N.kod && (!x.yon || !N.yon || x.yon === N.yon) && sogAd(x.nm) === sogAd(me0) && dk.every(function (y) { return y[0] !== x.kod; })) dk.push([x.kod, x.u]); });
        if (/Modüler Gövde/i.test(me0)) dk = KL.filter(function (x) { return /Kesme Başlığı/i.test(x.nm) && sogAd(x.nm) === sogAd(me0); }).map(function (x) { return [x.kod + (/Y Ekseni/i.test(x.nm) ? ' Y' : ''), x.u]; }).filter(function (y, i, a) { return a.findIndex(function (z) { return z[0] === y[0]; }) === i; });
        if (dk.length) sat.push([/Modüler Gövde/i.test(me0) ? 'Uyumlu başlıklar:' : /Başlığı/i.test(me0) ? 'Diğer başlıklar:' : 'Diğer katerler:', dk.slice(0, 10)]);
      }
      satir = sat;
    }
    /* resimler */

    var resimler = (m.productImages || []).map(function (i) { var s = ''; for (var k in i) if (typeof i[k] === 'string' && /\.(jpg|png|webp)$/i.test(i[k])) { s = i[k]; break; } return s.split('/').pop(); }).filter(Boolean);
    var czAd = me[3]; var SVG = me[7] && window.KTD_SVG ? window.KTD_SVG + me[7] : ''; var CZ = SVG ? 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==' : czAd ? IMG + czAd : (resimler.length >= 3 ? IMG + resimler[resimler.length - 1] : ''); if (SVG) czAd = czAd || 'svg'; /* teknik resim: kendi çizimimiz (SVG), yoksa tedarikçi resmi */
    var EXT = String(me[4] || '').split(',').map(Number); if (EXT.length < 5) EXT = [0, 0, 1200, 1200, 1200];
    var yazi = {}; String(me[5] || '').split(';').forEach(function (s) { var a2 = s.split(':'); if (a2.length < 2) return; var b2 = a2[1].split(',').map(Number); yazi[a2[0]] = { x: b2[0], y: b2[1], v: b2[2] === 1, w: b2[3] || 14, h: b2[4] || 20 }; });
    if (N.t === 'ko') Object.keys(yazi).forEach(function (k) { if (kol.indexOf(k.replace(/~\d+$/, '').split('#')[0]) < 0) delete yazi[k]; }); /* ko: tabloda olmayan harfler silinmez */
    var LJ = { L: 'Tutucu boyu', d: N.t === 'mal' ? 'Göbek çapı' : 'Sıkma çapı', D: (N.t === 'er' || N.t === 'mini') ? 'Gövde çapı' : 'Burun çapı', D1: (N.t === 'er' || N.t === 'mini') ? 'Somun çapı' : 'Gövde çapı', D2: 'Gövde çapı', G: 'Boy ayar vidası dişi', M: N.t === 'mal' ? 'Malafa vidası' : 'Boy ayar vidası dişi', Sıkma: 'Pens sıkma aralığı', f1: 'Fonksiyonel genişlik', l1: 'Fonksiyonel boy', Dm: 'Bağlantı çapı', Dmin: N.grp === 'ic' ? 'Min. delik çapı' : 'Min. işleme çapı', l3: 'Bara boyu' };
    if (N.kat) LJ.D1 = 'Gövde çapı';
    if (N.t === 'av') { LJ = { kg: 'Ağırlık' }; var ph = ''; [].forEach.call(document.querySelectorAll('#divUrunOzellikAlani p'), function (p) { var t = p.textContent.replace(/\s+/g, ' ').trim(); if (/^Ölçü harfleri/i.test(t)) ph = t.replace(/^Ölçü harfleri[^:]*:\s*/i, '').split(/\.\s/)[0]; }); ph.split(/\s+·\s+/).forEach(function (x) { var mm = x.match(/^(Ø?[A-Z][A-Za-z]?\d?(?:min|max)?)\s+(.+)$/); if (mm) LJ[mm[1]] = mm[2].replace(/\s*\(.*\)\s*$/, '').trim(); }); }
    if (N.t === 'ko' && KOLJ) LJ = KOLJ;
    if (N.t === 'bmt') { LJ = { C: /(^|\s)0°/.test(me[2]) ? 'Bağlama yüzeyinden somun ucuna boy' : 'Merkez yüksekliği', kg: 'Ağırlık' }; if (N.statik) { LJ.G = 'Tutucu boyu'; LJ.H = LJ.H1 = LJ.H2 = 'Bara merkez yüksekliği'; } }
    if (/Tarama Kafası/i.test(me[2])) { var sap0 = /Saplı/i.test(me[2]); LJ = { D: 'Kesme çapı', D1: 'Dış çap', d: sap0 ? 'Sap çapı' : 'Göbek (malafa) çapı', L: sap0 ? 'Toplam boy' : 'Boy', L1: 'Kafa boyu', Z: 'Diş sayısı' }; }
    if (N.t === 'wel') { LJ.D = 'Gövde çapı'; LJ.d2 = 'Gövde çapı'; LJ.d3 = 'Flanş tarafı gövde çapı'; }
    var lejant = kol.filter(function (k) { return LJ[k]; }).map(function (k) { return [ad(k), LJ[k]]; });
    var fiy = rows.filter(function (r) { return r.fiyat > 0; }).map(function (r) { return r.fiyat; });
    var S = { f: 'all', rows: rows };
    var FL = [['all', 'Tümü']].concat(gruplar.length <= 14 ? gruplar.map(function (g) { return [g, g]; }) : []);
    function ok(r) { return S.f === 'all' || r.grp === S.f; }

    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var root = document.createElement('div'); root.id = 'kpd'; root.setAttribute('data-ktd', '1'); if (N.t === 'ko') root.setAttribute('data-ko', '1'); if (N.ht) root.setAttribute('data-ht', String(m.productName).split(/\s+/)[0]);
    var bar = document.createElement('div'); bar.id = 'kpd-bar'; document.body.appendChild(bar);
    root.style.setProperty('--kc', kol.map(function (k, j) { if (N.t === 'kat') return !j ? 'minmax(70px,1fr)' : k === 'Uyumlu uç' ? 'minmax(84px,1.1fr)' : k.length <= 3 ? 'minmax(36px,.6fr)' : k.length <= 5 ? 'minmax(44px,.7fr)' : 'minmax(64px,.9fr)'; return j ? (k.length <= 2 ? 'minmax(50px,.8fr)' : k.length <= 5 ? 'minmax(64px,1fr)' : 'minmax(92px,1.2fr)') : 'minmax(72px,1fr)'; }).join(' ') + ' minmax(186px,2fr) minmax(124px,1.4fr) minmax(96px,1.1fr) 206px');
    var kh = KH; if (me[4] && EXT.length >= 5) kh = Math.max(30, Math.min(105, Math.round((EXT[3] - EXT[1] + 28) / (EXT[2] - EXT[0] + 28) * 100))); /* alan yüksekliği çizim oranına göre */
    var MK = []; String(me[6] || '').split(';').forEach(function (s) { var b3 = s.split(',').map(Number); if (b3.length >= 4) MK.push({ x: b3[0], y: b3[1], w: b3[2], h: b3[3], dx: b3[4] || 0, dy: b3[5] || 0 }); }); /* elle silinecek harfler */
    var etiket = 'KALDOR' + (N.s ? ' ' + N.s : ''), baslik = N.t === 'ko' ? String(m.productName) : N.t === 'av' ? String(m.productName).replace(/\s*\((SRDT|DT|SR)\)/g, '').replace(/\s+PRO\s*$/, '').trim() : N.t === 'bmt' ? String(m.productName) : N.c + ' ' + N.ad;
    var bagY = (function (b) { var m = String(b || '').match(/^(.*?)\s*\((.+)\)\s*$/); var pre = m ? m[1] : String(b || ''), inn = m ? m[2] : ''; pre = pre.replace(N.c, '').replace(/^[A-Z]+-?[A-Z]?\d+\b/, '').trim(); return [inn, pre].filter(Boolean).join(' · '); })(bag);

    function hero() {
      var th = resimler.map(function (r, i) { return '<button type="button" class="' + (i ? '' : 'on') + '" data-im="' + i + '" aria-label="Resim ' + (i + 1) + '"><img src="' + IMG + r + '" alt=""' + (i ? ' style="padding:4px"' : '') + '></button>'; }).join('');
      var bs = satir.map(function (s) { return '<div class="ln"><span>' + esc(s[0]) + '</span><div class="lk">' + s[1].map(function (l) { return '<a href="' + l[1] + '">' + esc(l[0]) + ' →</a>'; }).join('') + '</div></div>'; }).join('');
      var ara = fiy.length ? eur(Math.min.apply(0, fiy)) + (Math.max.apply(0, fiy) > Math.min.apply(0, fiy) ? '’dan başlayan fiyatlar' : '') : '';
      return '<div class="h"><div class="g"><div class="th">' + th + '</div>' +
        '<div class="big"><img id="kpd-big" src="' + IMG + resimler[0] + '" alt="' + esc(baslik) + '"></div></div>' +
        '<div class="r"><div><div class="et">' + esc(etiket) + '</div><h1 class="t">' + esc(baslik) + '</h1><div class="ml">' + (bagY ? '<b style="font-weight:600">' + esc(bagY) + '</b>' : '') + (bagAlt ? '<span style="color:#5B6675">' + (bagY ? '· ' : '') + esc(bagAlt) + '</span>' : '') + '</div></div>' +
        '<p class="d">' + esc(ac) + '</p>' +
        (bs ? '<div class="mid"><div class="bs"><div class="k">BAŞKA SEÇENEKLER</div>' + bs + '</div></div>' : '<div class="mid"><div class="bs" style="visibility:hidden;height:0;padding:0;border:0"></div></div>') +
        '<div class="bt"><div class="inf">' + (ara ? '<span><b>' + ara + '</b></span><i>·</i>' : '') + '<span><b>KDV hariç</b></span><i>·</i><a class="by" href="/UyeGiris">Bayi fiyatı için giriş yapın →</a></div><div class="bb"><a class="pr" href="#kpd-liste">Ölçü seç ↓</a><a class="wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, ' + m.productName + ' hakkında bilgi almak istiyorum. ' + location.href) + '">WhatsApp</a></div></div></div></div>';
    }
    function liste() {
      var h = '<div class="lw" id="kpd-liste"><div class="ls"><div class="sh"><div class="lh"><h2>Ölçü seç (mm)</h2><div class="fl">' +
        (FL.length > 2 ? FL.map(function (f) { return '<button type="button" data-f="' + esc(f[0]) + '" class="' + (S.f === f[0] ? 'on' : '') + '">' + esc(f[1]) + '</button>'; }).join('') : '') + '</div></div>' +
        '<div class="rw hd">' + kol.map(function (k) { return '<span>' + esc(ad(k)) + '</span>'; }).join('') + '<span>Stok kodu</span><span>Teslim</span><span>Fiyat</span><span>Adet · sepet</span></div></div><div class="tw"><div class="tb">';
      var sonG = null;
      S.rows.forEach(function (r, i) {
        if (!ok(r)) return;
        if (N.ht && r.grp && r.grp !== sonG) { sonG = r.grp; h += '<div class="grh">' + esc(r.grp) + '</div>'; }
        var q = '<div class="qt"><button type="button" data-q="-1" data-i="' + i + '" aria-label="Adedi azalt">−</button><span>' + r.adet + '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="Adedi artır">+</button></div>';
        var act = r.fiyat > 0 ? (r.sepette ? '<span class="ok">Sepette ✓</span>' : '<button type="button" class="b1" data-add="' + i + '">Sepete ekle</button>')
          : '<button type="button" class="b2' + (r.teklif ? ' on' : '') + '" data-tk="' + i + '">' + (r.teklif ? 'Listede ✓' : 'Teklif iste') + '</button>';
        h += '<div class="rw" data-r="' + i + '"' + (N.ht && r.grp ? ' data-g="' + esc(r.grp) + '"' : '') + '>' + r.v.map(function (x, j) { return j ? '<span>' + esc(x) + '</span>' : '<b>' + esc(x) + '</b>'; }).join('') + '<span class="sk">' + esc(r.kod) + '</span>' +
          (r.fiyat > 0 ? '<span class="tl">' + (r.gun && r.gun <= 15 ? 'En geç ' + r.gun + ' gün' : 'Sorunuz') + '</span><span><b style="color:#14284B">' + eur(r.fiyat) + '</b>' + (r.tlf ? '<small class="tr">≈ ' + trs(r.tlf) + '</small>' : '') + '</span>' : '<span style="color:#5B6675">Sorunuz</span><span style="font-weight:600;color:#5B6675">Fiyat sorunuz</span>') +
          '<div class="ac">' + q + act + '</div></div>';
      });
      var nt = S.rows.filter(function (r) { return r.teklif; }).length;
      h += '</div></div><div class="nt" style="padding:10px 16px">Fiyatlar adet başına · TL karşılığı günün kuruyla, kesin tutar sepette</div><div class="ft"><span>Bayi misiniz? <a href="/UyeGiris">Giriş yapın, bayi fiyatlarını görün</a></span>' + (nt ? '<button type="button" data-wa="1">' + nt + ' ölçü için WhatsApp\'tan teklif iste</button>' : '') + '</div></div>' +
        '<aside class="sp' + (CZ ? '' : ' nocz') + '"><div class="k">' + 'TEKNİK RESİM' + '</div>' + (czAd ? '<div class="czw crp" style="padding-top:' + kh + '%"><img id="kpd-cz" src="' + CZ + '" alt="Teknik resim" style="max-width:none">' +
        Object.keys(yazi).filter(function (k) { var y = yazi[k]; return !SVG && kol.indexOf(k.replace(/~\d+$/, '')) < 0 && !Object.keys(yazi).some(function (k2) { return kol.indexOf(k2.replace(/~\d+$/, '')) >= 0 && yazi[k2].x === y.x && yazi[k2].y === y.y; }); }).map(function (k) { return '<span class="mk" data-mk="' + esc(k) + '"></span>'; }).join('') + MK.map(function (q, j) { return '<span class="mk" data-mj="' + j + '"></span>'; }).join('') +
        Object.keys(yazi).filter(function (k) { return kol.indexOf(k.split(/[#~]/)[0]) >= 0; }).map(function (k) { var y = yazi[k]; return '<span class="ov' + (y.v ? ' v' : '') + '" data-ov="' + esc(k) + '"></span>'; }).join('') + '</div>' : (CZ ? '<img src="' + CZ + '" alt="Ölçü tablosu">' : '')) +
        '<div class="lg1">' + lejant.map(function (l) { return '<b>' + esc(l[0]) + '</b> ' + esc(l[1]).toLocaleLowerCase('tr-TR'); }).join(' · ') + '</div><div class="sel" id="kpd-sel">Satırın üzerine gelin, ölçüler burada görünür.</div></aside></div>';
      return h;
    }
    function genel() {
      if (!gen) return '';
      var tr = [].map.call(gen.querySelectorAll('tr'), function (x) { var c2 = x.children; return '<tr><th>' + esc(c2[0].textContent.trim()) + '</th><td>' + esc((c2[1] || c2[0]).textContent.trim()) + '</td></tr>'; }).join('');
      var ek = (N.ekT || []).map(function (e) { return '<div><h2>' + esc(e[0]) + '</h2><table class="ekt">' + e[1].map(function (r, i) { return '<tr>' + r.map(function (c) { return i ? '<td>' + esc(c) + '</td>' : '<th>' + esc(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }).join('');
      return '<div class="gz"><div><h2>Genel özellikler</h2><table>' + tr + '</table></div>' + ek + '</div>';
    }
    function cizBar() {
      var n = 0, t = 0, tt = 0; S.rows.forEach(function (r) { if (r.sepette) { n++; t += r.fiyat * r.adet; tt += r.tlf * r.adet; } });
      bar.style.display = n ? 'block' : 'none';
      bar.innerHTML = '<div class="in"><span>Sepette <b>' + n + ' ölçü</b> · <b>' + eur(t) + '</b> <span style="color:#C9D4E5">(≈ ' + tl(tt) + ') KDV hariç</span></span><a href="/checkout">Sepete git →</a></div>';
    }
    var kuy = document.querySelector('.ProductDetail .kuy'); var AKS = null; /* aksesuar (ör. Capto kare saplı adaptör → Uyumlu Katerler) */
    var LS = null;
    function yerles() {
      var box = root.querySelector('.czw'), im = document.getElementById('kpd-cz'); if (!box || !im) return;
      var W = box.clientWidth, Hh = box.clientHeight; if (!W || !Hh) return;
      var m = 14, x0 = Math.max(0, EXT[0] - m), y0 = Math.max(0, EXT[1] - m), x1 = Math.min(1200, EXT[2] + m), y1 = Math.min(EXT[4] || 1200, EXT[3] + m);
      var sc = Math.min(W / (x1 - x0), Hh / (y1 - y0)), ox = (W - (x1 - x0) * sc) / 2 - x0 * sc, oy = (Hh - (y1 - y0) * sc) / 2 - y0 * sc;
      im.style.width = (1200 * sc) + 'px'; im.style.left = ox + 'px'; im.style.top = oy + 'px';
      LS = { s: sc, ox: ox, oy: oy };
      [].forEach.call(box.querySelectorAll('.mk'), function (o) { var y = o.dataset.mk ? yazi[o.dataset.mk] : MK[+o.dataset.mj]; if (!y) return; var w = (y.v ? y.h : y.w), h = (y.v ? y.w : y.h); o.style.left = (y.x * sc + ox) + 'px'; o.style.top = (y.y * sc + oy) + 'px'; var p = o.dataset.mk ? 4 : 1; o.style.width = (w * sc + p) + 'px'; o.style.height = (h * sc + p) + 'px'; if (y.dx || y.dy) { o.style.background = 'url("' + im.src + '") no-repeat'; o.style.backgroundSize = (1200 * sc) + 'px auto'; o.style.backgroundPosition = (-((y.x - w / 2 - y.dx) * sc - p / 2)) + 'px ' + (-((y.y - h / 2 - y.dy) * sc - p / 2)) + 'px'; } /* kopya maske: tarama (hatch) deseninin üstündeki çizgiyi komşu desenle örter */ });
      [].forEach.call(box.querySelectorAll('.ov'), function (o) { var y = yazi[o.dataset.ov]; if (!y) return; o.style.left = (y.x * sc + ox) + 'px'; o.style.top = (y.y * sc + oy) + 'px';
        if (y.v) { o.style.minWidth = (y.h * sc + 3) + 'px'; o.style.minHeight = (y.w * sc + 2) + 'px'; } else { o.style.minWidth = (y.w * sc + 3) + 'px'; o.style.minHeight = (y.h * sc + 2) + 'px'; } });
    }
    function sigdir() {
      var box = root.querySelector('.czw'); if (!box) return; var B = box.getBoundingClientRect();
      var ov = [].filter.call(box.querySelectorAll('.ov'), function (o) { return o.style.display === 'block'; }); if (!ov.length) return;
      var f = 10.5;
      function uygula() { ov.forEach(function (o) { o.style.fontSize = f + 'px'; o.style.marginLeft = '0px'; o.style.marginTop = '0px'; }); }
      function cakisma() { var R = ov.map(function (o) { return o.getBoundingClientRect(); }); for (var i = 0; i < R.length; i++) for (var j = i + 1; j < R.length; j++) { if (R[i].left < R[j].right - 1 && R[j].left < R[i].right - 1 && R[i].top < R[j].bottom - 1 && R[j].top < R[i].bottom - 1) return true; } return false; }
      uygula(); while (f > 8 && cakisma()) { f -= 0.5; uygula(); }
      ov.forEach(function (o) { var r = o.getBoundingClientRect(), dx = 0, dy = 0; if (r.right > B.right - 2) dx = B.right - 2 - r.right; if (r.left + dx < B.left + 2) dx = B.left + 2 - r.left; if (r.bottom > B.bottom - 2) dy = B.bottom - 2 - r.bottom; if (r.top + dy < B.top + 2) dy = B.top + 2 - r.top; if (dx) o.style.marginLeft = dx + 'px'; if (dy) o.style.marginTop = dy + 'px'; });
    }
    function hiza() {
      var bs = root.querySelector('.bs'), ls = root.querySelector('.lw .ls'), sp = root.querySelector('.lw .sp'), d = root.querySelector('p.d'); if (!bs || !ls) return;
      var K = root.getBoundingClientRect(), W = Math.round(K.width - PANEL - 20);
      var gizli = sp && sp.classList.contains('nocz');
      if (window.innerWidth > 1200 && W > 760 && !gizli) { ls.style.flex = '0 0 ' + W + 'px'; if (sp) { sp.style.flex = '0 0 ' + PANEL + 'px'; sp.style.maxWidth = PANEL + 'px'; } } else { ls.style.flex = ''; if (sp) { sp.style.flex = ''; sp.style.maxWidth = ''; } }
      var R = (window.innerWidth > 1200 && W > 760) ? K.left + W : ls.getBoundingClientRect().right;
      var bw = Math.round(R - bs.getBoundingClientRect().left);
      if (bw >= 460) { bs.style.width = bw + 'px'; bs.style.maxWidth = 'none'; if (d) d.style.maxWidth = Math.max(300, Math.round(R - d.getBoundingClientRect().left)) + 'px'; } else { bs.style.width = ''; bs.style.maxWidth = '560px'; if (d) d.style.maxWidth = ''; }
      yerles();
    }
    function render() { root.innerHTML = hero() + liste() + '<div id="kpd-kuy" class="kuyw"></div>' + genel(); if (kuy) root.querySelector('#kpd-kuy').appendChild(kuy); else { if (!AKS) { var ak0 = document.getElementById('UrunAksesuarDiv'); if (ak0 && ak0.querySelector('.productItem')) { AKS = ak0; AKS.style.visibility = 'visible'; AKS.style.display = 'block'; } } if (AKS) { root.querySelector('#kpd-kuy').appendChild(AKS); setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 300); } } cizBar(); hiza(); }
    root.addEventListener('mouseover', function (e) {
      var w = e.target.closest && e.target.closest('.rw[data-r]'); var el = document.getElementById('kpd-sel'); if (!w || !el) return;
      var r = S.rows[+w.dataset.r]; var V = {}; kol.forEach(function (k, j) { V[k] = r.v[j]; });
      var fig = (V.d3 != null && V.d2 != null && sayi(V.d3) && sayi(V.d3) !== sayi(V.d2)) ? '2' : '1'; /* v5.5: iki çizimli resimde (kısa/uzun gövde) değer doğru çizime yazılır */
      [].forEach.call(root.querySelectorAll('.sp .ov'), function (o) { var kk = o.dataset.ov.replace(/~\d+$/, '').split('#'), k = kk[0], fg = kk[1]; o.classList.remove('pas'); if (fg && fg !== fig) { o.textContent = ad(k); o.classList.add('pas'); o.style.display = 'block'; } else if (V[k] != null && V[k] !== '–') { o.textContent = ad(k) + ' ' + V[k]; o.style.display = 'block'; } else o.style.display = 'none'; }); sigdir();
      el.innerHTML = '<b>' + esc(r.v[0]) + (V.L ? ' · L ' + esc(V.L) + ' mm' : '') + '</b><br>' + kol.slice(1).filter(function (k) { return k !== 'L'; }).map(function (k) { return esc(ad(k)) + ' <b>' + esc(V[k]) + '</b>'; }).join(' · ');
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.im != null && b.closest('.th')) { var i = +b.dataset.im; document.getElementById('kpd-big').src = IMG + resimler[i]; [].forEach.call(root.querySelectorAll('.th button'), function (x) { x.classList.toggle('on', x === b); }); return; }
      if (b.dataset.f) { S.f = b.dataset.f; render(); return; }
      if (b.dataset.q) { var r = S.rows[+b.dataset.i]; r.adet = Math.max(r.kd || 1, r.adet + (+b.dataset.q) * (r.kd || 1)); render(); return; }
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
    window.addEventListener('resize', hiza); root.addEventListener('load', function (e) { if (e.target && e.target.id === 'kpd-cz') yerles(); }, true);
    if (SVG) fetch(SVG).then(function (r) { return r.text(); }).then(function (s) { var d = new DOMParser().parseFromString(s, 'image/svg+xml'); [].forEach.call(d.querySelectorAll('[data-dim]'), function (g) { if (g.getAttribute('data-dim').split(' ').every(function (k) { return kol.indexOf(k) < 0; })) g.remove(); }); var im = document.getElementById('kpd-cz'); if (im) im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(d)); }).catch(function () { });
    render();
    anchor.parentNode.insertBefore(root, anchor); hiza(); setTimeout(hiza, 250); setTimeout(hiza, 1200); window.addEventListener('load', hiza);
    if (!kuy) { var kn = 0, kt = setInterval(function () { var q = document.querySelector('.ProductDetail .kuy'); if (q) { kuy = q; var h2 = root.querySelector('#kpd-kuy'); if (h2) h2.appendChild(q); clearInterval(kt); } else if (++kn > 60) clearInterval(kt); }, 250); }
    anchor.style.display = 'none';
    var bz = document.getElementById('BenzerUrunDiv'); if (bz) { var w = document.createElement('div'); w.className = 'bz'; w.appendChild(bz); root.parentNode.insertBefore(w, root.nextSibling); }
  }
  function go() { try { build(); } catch (e) { window.__tdErr = String(e && e.stack || e); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  var k = 0, t = setInterval(function () { go(); if (++k > 30 || document.getElementById('kpd')) clearInterval(t); }, 300);
})();
;
/* v4.2 fiyat kutusu: uç sayfalarıyla aynı standart (teknik resim üstünde seçili ölçü + fiyat, seçili satır, başlık hizası) */
(function () {
  var CSS = '#kpd .sp #kpd-sel{display:none!important}#kpd .sp .pzw{background:#fff;border:1px solid #E3E7EE;border-radius:10px;padding:16px 18px;margin:0 0 16px;font-size:13.5px;line-height:1.4}' +
    '#kpd .pzw .pl{display:block;font-size:11.5px;font-weight:600;letter-spacing:.05em;color:#7A8594;margin:0 0 6px;line-height:1.35}#kpd .pzw .pm{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 12px}#kpd .pzw .pm b{font-size:26px;font-weight:700;color:#14284B;letter-spacing:-.01em}' +
    '#kpd .pzw .pt{font-size:16px;font-weight:700;color:#14284B;margin-top:2px}#kpd .pzw .pt i{font-style:normal;font-weight:500;font-size:13px;color:#7A8594}#kpd .pzw .pb{font-size:20px;font-weight:700;color:#14284B}' +
    '#kpd .rw[data-r]{cursor:pointer}#kpd .rw[data-r].sec,#kpd .rw[data-r].sec:nth-child(even){background:#E8F0FB;box-shadow:inset 3px 0 0 #1F4E8C}#kpd .lw .sp{position:sticky;align-self:flex-start}#kpd .lw{flex-wrap:wrap}' +
    '#kpd.cmp2 .ac{gap:4px}#kpd.cmp2 .rw .b1{padding:0 9px;font-size:12px}#kpd.cmp2 .qt button{width:24px}#kpd.cmp2 .rw .tl{font-size:12px}#kpd .grh{padding:9px 16px 7px;background:#F1F4F8;border-top:1px solid #E3E7EE;font-size:13px;font-weight:700;color:#14284B;letter-spacing:.01em}#kpd.cmp3 .rw{gap:5px;font-size:12px;padding-left:10px;padding-right:10px}#kpd.cmp3 .rw.hd{font-size:11.5px}#kpd .tb small.tr{display:none}#kpd .sp .lg1{font-size:12px;color:#7A8594;line-height:1.6;margin-top:10px}#kpd .sp .lg1 b{color:#36414F;font-weight:600}#kpd.cmp2 .lw{gap:16px;column-gap:16px}#kpd.cmp2 .sp{padding:14px}#kpd.cmp2 .sp .pzw{padding:14px}#kpd.cmp2 .pzw .pm b{font-size:23px}';
  var sel = -1, M0 = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function kol(k) { return [].map.call(k.querySelectorAll('.rw.hd > *'), function (x) { return x.textContent.trim(); }); }
  function kutu(k, w) {
    var box = k.querySelector('.sp .pzw'); if (!box || !w) return;
    var h = kol(k), c = w.children, iL = h.indexOf('L'), iF = h.findIndex(function (x) { return /fiyat/i.test(x); });
    var pr = [c[0].textContent.trim()], v1 = c[1] ? c[1].textContent.trim() : '';
    if (h[1] === 'Uyumlu uç' && v1) pr.push(v1);
    if (iL > 0 && c[iL] && /\d/.test(c[iL].textContent)) pr.push('L ' + c[iL].textContent.trim());
    else if (h[1] && h[1].length <= 3 && /\d/.test(v1)) pr.push(h[1] + ' ' + v1);
    var sk0 = w.querySelector('.sk'); if (k.getAttribute('data-ko') && sk0 && sk0.textContent.trim()) pr = [sk0.textContent.trim()]; if (k.getAttribute('data-ht')) pr = [[k.getAttribute('data-ht') + ' ' + c[0].textContent.trim()].concat(w.getAttribute('data-g') ? [w.getAttribute('data-g')] : []).join(' · ')];
    var ad = 'SEÇİLİ ÜRÜN · ' + pr.join(' / ');
    var fc = iF >= 0 ? c[iF] : null, eur = '', tl = '';
    if (fc) { var b = fc.querySelector('b'), sm = fc.querySelector('small'); eur = b ? b.textContent.trim() : ''; tl = sm ? sm.textContent.trim() : ''; }
    box.innerHTML = '<div class="pl">' + esc(ad) + '</div>' + (/€/.test(eur) ? '<div class="pm"><b>' + esc(eur) + '</b></div>' + (tl ? '<div class="pt">' + esc(tl) + ' <i>+ KDV</i></div>' : '') : '<div class="pb">Fiyat sorunuz</div>');
  }
  function goster(k, w) { if (!w) return; kutu(k, w); try { w.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })); } catch (e) { } }
  function secili(k) { return k.querySelector('.rw[data-r].sec') || k.querySelector('.rw[data-r]'); }
  var KC0 = null;
  function sigdir(k) {
    /* tablo taşıyorsa: önce sıkı düzen (panel 360 + dar sütunlar), yine taşıyorsa panel tablonun altına */
    var sp = k.querySelector('.lw .sp'), ls = k.querySelector('.lw .ls'), tw = k.querySelector('.lw .tw'); if (!sp || !ls || !tw) return;
    if (KC0 == null) KC0 = k.style.getPropertyValue('--kc');
    k.classList.remove('cmp2'); k.classList.remove('cmp3'); if (KC0) k.style.setProperty('--kc', KC0);
    if (window.innerWidth <= 1200 || sp.classList.contains('nocz')) return;
    var K = k.getBoundingClientRect(), Wn = Math.round(K.width - 432 - 20);
    if (Wn > 760) { ls.style.flex = '0 0 ' + Wn + 'px'; sp.style.flex = '0 0 432px'; sp.style.maxWidth = '432px'; }
    if (tw.scrollWidth <= tw.clientWidth + 2) { var im0 = k.querySelector('#kpd-cz'); if (im0) try { im0.dispatchEvent(new Event('load')); } catch (e) { } return; }
    var P = 330, W = Math.round(K.width - P - 16);
    k.classList.add('cmp2'); if (KC0) k.style.setProperty('--kc', KC0.replace('minmax(186px,2fr)', 'minmax(150px,1.6fr)').replace('minmax(124px,1.4fr)', 'minmax(106px,1.1fr)').replace(/206px$/, '184px'));
    ls.style.flex = '0 0 ' + W + 'px'; sp.style.flex = '0 0 ' + P + 'px'; sp.style.maxWidth = P + 'px';
    if (tw.scrollWidth > tw.clientWidth + 2 && k.getAttribute('data-ko')) { k.classList.add('cmp3'); k.style.setProperty('--kc', k.style.getPropertyValue('--kc').replace(/minmax\(50px,\.8fr\)/g, 'minmax(34px,.6fr)').replace(/minmax\(64px,1fr\)/g, 'minmax(46px,.8fr)').replace(/minmax\(92px,1\.2fr\)/g, 'minmax(66px,1fr)').replace(/minmax\(72px,1fr\)/, 'minmax(60px,1fr)')); }
    if (tw.scrollWidth > tw.clientWidth + 2 && !k.getAttribute('data-ko')) { k.classList.remove('cmp2'); if (KC0) k.style.setProperty('--kc', KC0); ls.style.flex = '1 1 100%'; sp.style.flex = '0 1 432px'; sp.style.maxWidth = '432px'; }
    var im = k.querySelector('#kpd-cz'); if (im) try { im.dispatchEvent(new Event('load')); } catch (e) { } /* teknik resmi yeni panel genişliğine yerleştir */
  }
  function hiza(k) {
    sigdir(k);
    var sp = k.querySelector('.lw .sp'), ls = k.querySelector('.lw .ls'), hd = k.querySelector('.lw .rw.hd'); if (!sp || !ls || !hd) return;
    var yan = sp.getBoundingClientRect().left > ls.getBoundingClientRect().right - 5;
    sp.style.marginTop = '0px'; sp.style.top = '';
    if (!yan) { sp.style.marginTop = ''; return; }
    var lt = ls.getBoundingClientRect().top, bx = sp.querySelector('.pzw');
    var M = 0; /* v4.3: panel üstü = ölçü seç kartının üstü */
    if (lt < 0 && M0 != null) M = M0; else M0 = M;
    sp.style.marginTop = M + 'px'; sp.style.top = Math.max(12, Math.min(M, window.innerHeight - sp.offsetHeight - 8)) + 'px';
  }
  function kur(k) {
    var sp = k.querySelector('.lw .sp'); if (!sp || sp.classList.contains('nocz')) return;
    if (!sp.querySelector('.pzw')) { var d = document.createElement('div'); d.className = 'pzw'; sp.insertBefore(d, sp.firstChild); }
    var rows = [].slice.call(k.querySelectorAll('.rw[data-r]')); if (!rows.length) return;
    var w = rows.filter(function (r) { return r.dataset.r === String(sel); })[0] || rows[0]; sel = +w.dataset.r;
    rows.forEach(function (r) { r.classList.toggle('sec', r === w); });
    goster(k, w); hiza(k);
  }
  function bagla(k) {
    if (k.dataset.pz) return; k.dataset.pz = 1;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    k.addEventListener('mouseover', function (e) { var w = e.isTrusted && e.target.closest && e.target.closest('.rw[data-r]'); if (w) kutu(k, w); });
    k.addEventListener('mouseleave', function (e) { if (e.target && e.target.classList && e.target.classList.contains('tb')) goster(k, secili(k)); }, true);
    k.addEventListener('click', function (e) { var w = e.target.closest && e.target.closest('.rw[data-r]'); if (!w || e.target.closest('button,a,input,select')) return; sel = +w.dataset.r; [].forEach.call(k.querySelectorAll('.rw[data-r]'), function (r) { r.classList.toggle('sec', r === w); }); goster(k, w); });
    new MutationObserver(function () { if (!k.querySelector('.sp .pzw')) setTimeout(function () { kur(k); }, 0); }).observe(k, { childList: true });
    window.addEventListener('resize', function () { hiza(k); }); window.addEventListener('load', function () { hiza(k); });
    kur(k); setTimeout(function () { hiza(k); }, 400); setTimeout(function () { hiza(k); }, 1500);
  }
  var n = 0, t = setInterval(function () { var k = document.getElementById('kpd'); if (k && (k.getAttribute('data-ktd') || (window.productDetailModel && !(window.KUD_P || []).some(function (p) { return p[0] === window.productDetailModel.productId; }))) && k.querySelector('.lw .sp') && k.querySelector('.rw[data-r]')) { clearInterval(t); bagla(k); } else if (++n > 60) clearInterval(t); }, 250);
})();
;
/* v4.4 yapışkan fiyat şeridi: fiyat kutusu ekrandan çıkınca altta seçili ürün + fiyat + sepete ekle (takım ve uç sayfaları) */
(function () {
  var CSS = '#kpd-fbar{position:fixed;bottom:0;z-index:900;background:#fff;border:1px solid #E3E7EE;border-bottom:0;border-radius:12px 12px 0 0;box-shadow:0 -6px 24px rgba(14,26,43,.12);padding:10px 16px;display:none;align-items:center;gap:14px;font-family:Inter,system-ui,sans-serif;box-sizing:border-box}' +
    '#kpd-fbar.on{display:flex}#kpd-fbar .bi{flex:1 1 auto;min-width:0}#kpd-fbar .bl{font-size:11px;font-weight:600;letter-spacing:.05em;color:#7A8594;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#kpd-fbar .bp{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap}#kpd-fbar .bp b{font-size:20px;font-weight:700;color:#14284B}#kpd-fbar .bp span{font-size:13.5px;font-weight:600;color:#14284B}#kpd-fbar .bp i{font-style:normal;font-weight:500;font-size:12px;color:#7A8594}' +
    '#kpd-fbar button{flex:0 0 auto;border:0;border-radius:8px;font:600 13.5px Inter,system-ui,sans-serif;padding:10px 14px;cursor:pointer}#kpd-fbar .bs{background:#14284B;color:#fff}#kpd-fbar .bo{background:#EEF2F8;color:#14284B}' +
    '@media(max-width:700px){#kpd-fbar{padding:8px 76px 8px 12px;gap:8px;border-radius:0}#kpd-fbar .bp b{font-size:17px}#kpd-fbar .bp span{font-size:12px}#kpd-fbar .bo{display:none}#kpd-fbar button{padding:9px 11px;font-size:13px}}';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function kutu(k) { return k.querySelector('.sp .pzw') || k.querySelector('#kpd-sel .pz'); }
  function satir(k) { return k.querySelector('.rw[data-r].sec') || k.querySelector('.rw[data-r]'); }
  function sepetBtn(w) { return w ? [].filter.call(w.querySelectorAll('button'), function (b) { return /sepete/i.test(b.textContent); })[0] : null; }
  function kur(k) {
    if (document.getElementById('kpd-fbar')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var bar = document.createElement('div'); bar.id = 'kpd-fbar'; document.body.appendChild(bar);
    var son = '';
    function doldur() {
      var bx = kutu(k); if (!bx) return '';
      var pl = bx.querySelector('.pl'), pm = bx.querySelector('.pm b'), pt = bx.querySelector('.pt'), pb = bx.querySelector('.pb');
      var tl = pt ? pt.textContent.replace(/\+\s*KDV/i, '').trim() : '';
      var h = '<div class="bi">' + (pl ? '<div class="bl">' + esc(pl.textContent.trim()) + '</div>' : '') + '<div class="bp">' + (pm ? '<b>' + esc(pm.textContent.trim()) + '</b>' + (tl ? '<span>' + esc(tl) + ' <i>+ KDV</i></span>' : '') : '<b>' + esc(pb ? pb.textContent.trim() : '') + '</b>') + '</div></div>' +
        '<button type="button" class="bo" data-b="git">Ölçü tablosu</button>' + (pm && sepetBtn(satir(k)) ? '<button type="button" class="bs" data-b="sep">Sepete ekle</button>' : '');
      if (h !== son) { bar.innerHTML = h; son = h; }
    }
    function bak() {
      var bx = kutu(k), lw = k.querySelector('.lw'); if (!bx || !lw) { bar.classList.remove('on'); return; }
      var B = bx.getBoundingClientRect(), L = lw.getBoundingClientRect(), H = window.innerHeight;
      var gorunur = B.height > 0 && B.top > -B.height * 0.4 && B.top < H - 60;
      var on = !gorunur && L.top < H - 120;
      if (on) { doldur(); var K = k.getBoundingClientRect(); if (window.innerWidth > 700) { bar.style.left = Math.round(K.left) + 'px'; bar.style.width = Math.round(K.width) + 'px'; } else { bar.style.left = '0px'; bar.style.width = '100%'; } }
      var cb = document.getElementById('kpd-bar'); bar.style.bottom = (cb && getComputedStyle(cb).display !== 'none' ? cb.offsetHeight : 0) + 'px';
      bar.classList.toggle('on', on);
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var w = satir(k);
      if (b.dataset.b === 'git') { var t = (w || k.querySelector('.lw')).getBoundingClientRect().top + window.scrollY - 140; window.scrollTo({ top: Math.max(0, t), behavior: 'smooth' }); }
      else if (b.dataset.b === 'sep') { var s = sepetBtn(w); if (s) s.click(); }
    });
    var rq = 0; function plan() { if (rq) return; rq = requestAnimationFrame(function () { rq = 0; bak(); }); }
    window.addEventListener('scroll', plan, { passive: true }); window.addEventListener('resize', plan);
    new MutationObserver(function () { if (bar.classList.contains('on')) doldur(); }).observe(k, { childList: true, subtree: true, characterData: true });
    bak();
  }
  var n = 0, t = setInterval(function () { var k = document.getElementById('kpd'); if (k && k.querySelector('.lw') && kutu(k)) { clearInterval(t); kur(k); } else if (++n > 80) clearInterval(t); }, 300);
})();
