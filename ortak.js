function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
function para(n) { return Number(n || 0).toLocaleString('tr-TR') + ' TL'; }
function satirlar(m) { return String(m || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }
// Kayıtları işleyen Google Apps Script adresi
var API = 'https://script.google.com/macros/s/AKfycbwkzcDStNnSkiMKOEaCSh9eDOiZwZ0GVqVs8clIqiLO-nF-p3wUp44r9WYsk3hQpE-B/exec';
// Sunucudaki fonksiyonu çağırır: cagir('kayitOl', veri).then(...)
function cagir(ad) {
  var arg = Array.prototype.slice.call(arguments, 1);
  return fetch(API, { method: 'POST', credentials: 'omit', body: JSON.stringify({ f: ad, a: arg }) })
    .then(function (r) { return r.json(); })
    .catch(function () { throw new Error('Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.'); })
    .then(function (s) { if (s.e) throw new Error(s.e); return s.v; });
}
function kimlik() { return new URLSearchParams(location.search).get('id') || ''; }
function sayfa(yol) { return new URL(yol, location.href).href; }
function mesaj(el, metin, iyi) { el.textContent = metin || ''; el.className = 'mesaj' + (iyi ? ' iyi' : ''); }
function kopyala(metin, btn) {
  var t = document.createElement('textarea'); t.value = metin; document.body.appendChild(t); t.select();
  var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
  t.remove(); var eski = btn.textContent; btn.textContent = ok ? 'Kopyalandı' : 'Kopyalanamadı';
  setTimeout(function () { btn.textContent = eski; }, 1800);
}
function odemeHtml(a, ucret) {
  return '<div class="odeme"><div><span>Tutar</span><b>' + esc(para(ucret)) + '</b></div><div><span>Alıcı</span><b>' + esc(a.alici) +
    '</b></div><div><span>IBAN</span><b>' + esc(a.iban) + '</b></div></div>';
}
// Admin ve görevli oturumu
var Oturum = {
  al: function () { try { return localStorage.getItem('longoz_oturum') || ''; } catch (e) { return Oturum.x || ''; } },
  yaz: function (v) { Oturum.x = v; try { localStorage.setItem('longoz_oturum', v); } catch (e) {} },
  bitti: function (e) { return /OTURUM:/.test(e.message); }
};
