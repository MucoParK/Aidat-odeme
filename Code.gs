// Aidat Takibi – Google E-Tablolar bağlantısı
// Bu kod, uygulamanın verilerini bu e-tabloda saklar.
// PIN: uygulamada "Bağlan" derken aynı PIN'i girmelisiniz.
var PIN = '__PIN__';

var VERI = 'Veri', TABLO = 'Aidat Tablosu', PARCA = 40000;

function doGet() {
  var url = '';
  try { url = kitap().getUrl(); } catch (err) {}
  return out({ ok: true, mesaj: 'Aidat Takibi bağlantısı çalışıyor. Bu adresi uygulamaya yapıştırın.', tablo: url });
}

// E-tablonun içinden açıldıysa o tabloyu, script.google.com'dan açıldıysa
// Drive'da "Aidat Verileri" adlı yeni bir tablo kullanır.
function kitap() {
  var a = SpreadsheetApp.getActive();
  if (a) return a;
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('TABLO_ID');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (err) {} }
  var ss = SpreadsheetApp.create('Aidat Verileri');
  p.setProperty('TABLO_ID', ss.getId());
  return ss;
}

// İsterseniz düzenleyicide bu işlevi bir kez "Çalıştır"arak izinleri önceden verebilirsiniz.
function kurulum() {
  Logger.log('Tablo: ' + kitap().getUrl());
}

function doPost(e) {
  var body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad_request' }); }
  if (String(body.pin) !== String(PIN)) return out({ ok: false, error: 'pin' });
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var cur = oku();
    if (body.action === 'get') return out({ ok: true, rev: cur.rev, data: cur.data, updated: cur.updated });
    if (body.action === 'put') {
      if (body.force !== true && Number(body.rev) !== cur.rev) {
        return out({ ok: false, error: 'conflict', rev: cur.rev, data: cur.data, updated: cur.updated });
      }
      var rev = cur.rev + 1, updated = new Date().toISOString();
      yaz(body.data, rev, updated);
      try { tablo(body.data); } catch (err) {}
      return out({ ok: true, rev: rev, updated: updated });
    }
    return out({ ok: false, error: 'bad_request' });
  } finally {
    lock.releaseLock();
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function sayfa(ad) {
  var ss = kitap();
  return ss.getSheetByName(ad) || ss.insertSheet(ad);
}

function oku() {
  var sh = sayfa(VERI), n = sh.getLastRow();
  if (n < 1) return { rev: 0, data: null, updated: null };
  var v = sh.getRange(1, 1, n, 2).getValues();
  var rev = Number(v[0][0]) || 0, updated = v[0][1] || null, txt = '';
  for (var i = 1; i < v.length; i++) txt += String(v[i][0]);
  return { rev: rev, updated: updated, data: txt ? JSON.parse(txt) : null };
}

function yaz(data, rev, updated) {
  var sh = sayfa(VERI), txt = JSON.stringify(data), rows = [[rev, updated]];
  for (var i = 0; i < txt.length; i += PARCA) rows.push([txt.slice(i, i + PARCA), '']);
  sh.clear();
  sh.getRange(1, 1, rows.length, 2).setNumberFormat('@').setValues(rows);
}

function sonraki(m) {
  var y = Number(m.slice(0, 4)), a = Number(m.slice(5)) + 1;
  if (a > 12) { a = 1; y++; }
  return y + '-' + (a < 10 ? '0' : '') + a;
}

// Okunaklı özet sayfası: daireler × aylar ve ekstra ödemeler
function tablo(d) {
  var tz = Session.getScriptTimeZone(), s = d.settings || {}, dues = d.dues || {}, ex = d.extras || [];
  var flats = (d.flats || []).filter(function (f) { return !f.muaf; });
  var simdi = Utilities.formatDate(new Date(), tz, 'yyyy-MM'), aylar = [], m = s.start || simdi;
  while (m <= simdi && aylar.length < 240) { aylar.push(m); m = sonraki(m); }
  var AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  var bas = ['Daire', 'Ad Soyad']
    .concat(aylar.map(function (x) { return AY[Number(x.slice(5)) - 1] + ' ' + x.slice(0, 4); }))
    .concat(ex.map(function (e) { return e.title; }))
    .concat(['Borç']);
  var satirlar = flats.map(function (f) {
    var borc = 0, r = [f.no, f.name || ''];
    aylar.forEach(function (x) {
      var p = dues[x] && dues[x].paid && dues[x].paid[f.id];
      if (!p) borc += (dues[x] && dues[x].amt != null ? dues[x].amt : s.aidat) || 0;
      r.push(p ? '✓' : '✗');
    });
    ex.forEach(function (e) {
      var p = e.paid && e.paid[f.id];
      if (!p) borc += e.amt || 0;
      r.push(p ? '✓' : '✗');
    });
    r.push(borc);
    return r;
  });
  var sh = sayfa(TABLO);
  sh.clear();
  sh.clearConditionalFormatRules();
  sh.getRange(1, 1).setValue((s.name || 'Apartman') + ' – son güncelleme ' + Utilities.formatDate(new Date(), tz, 'dd.MM.yyyy HH:mm')).setFontWeight('bold').setFontSize(13);
  sh.getRange(3, 1, 1, bas.length).setValues([bas]).setFontWeight('bold').setBackground('#e8edff');
  if (satirlar.length) {
    var g = sh.getRange(4, 1, satirlar.length, bas.length);
    g.setValues(satirlar).setHorizontalAlignment('center');
    sh.getRange(4, 2, satirlar.length, 1).setHorizontalAlignment('left');
    sh.getRange(4, bas.length, satirlar.length, 1).setNumberFormat('#,##0 "' + (s.cur || '₺') + '"').setFontWeight('bold');
    sh.setConditionalFormatRules([
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('✗').setFontColor('#d23b1e').setBackground('#fdebe6').setRanges([g]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('✓').setFontColor('#1a37b0').setRanges([g]).build()
    ]);
  }
  sh.setFrozenRows(3);
  sh.setFrozenColumns(2);
  giderler(d);
}

function giderler(d) {
  var s = d.settings || {}, xs = (d.expenses || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  var sh = sayfa('Giderler');
  sh.clear();
  sh.getRange(1, 1, 1, 5).setValues([['Tarih', 'Açıklama', 'Kategori', 'Not', 'Tutar']]).setFontWeight('bold').setBackground('#e8edff');
  if (xs.length) {
    sh.getRange(2, 1, xs.length, 5).setValues(xs.map(function (x) { return [x.date || '', x.title || '', x.cat || '', x.note || '', Number(x.amt) || 0]; }));
    sh.getRange(2, 5, xs.length, 1).setNumberFormat('#,##0 "' + (s.cur || '₺') + '"');
  }
  sh.setFrozenRows(1);
}
