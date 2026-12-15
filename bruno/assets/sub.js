/* páginas internas: menu do celular e funções comuns do blog */
(function () {
  var burger = document.getElementById('burger'), label = document.getElementById('burger-label'), panel = document.getElementById('mnav');
  if (!burger || !panel) return;
  function setOpen(open, focusBack) {
    panel.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    label.textContent = open ? 'Fechar' : 'Menu';
    document.body.classList.toggle('lock', open);
    if (open) { var f = panel.querySelector('a'); if (f) f.focus(); }
    else if (focusBack) burger.focus();
  }
  burger.setAttribute('aria-label', 'Abrir menu');
  burger.addEventListener('click', function () { setOpen(!panel.classList.contains('open'), true); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false, false); });
  panel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setOpen(false, true); return; }
    if (e.key !== 'Tab') return;
    var items = [burger].concat(Array.prototype.slice.call(panel.querySelectorAll('a')));
    if (e.shiftKey && document.activeElement === panel.querySelector('a')) { e.preventDefault(); burger.focus(); }
    else if (!e.shiftKey && document.activeElement === items[items.length - 1]) { e.preventDefault(); burger.focus(); }
  });
  burger.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) setOpen(false, true); });
  window.matchMedia('(min-width: 1120px)').addEventListener('change', function (m) { if (m.matches) setOpen(false, false); });
})();

var Blog = (function () {
  // o texto dos artigos continua vindo do WordPress do Bruno: publicar lá atualiza este site
  var API = 'https://brunoeducom.com.br/wp-json/wp/v2/';
  var MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function data(d) { var p = d.split('-'); return +p[2] + ' ' + MESES[+p[1] - 1] + ' ' + p[0]; }
  function link(slug) { return 'artigo.html?s=' + encodeURIComponent(slug); }
  function txt(h) { var t = document.createElement('textarea'); t.innerHTML = h; return t.value.trim(); }
  function fromWP(p) {
    var terms = [].concat.apply([], (p._embedded && p._embedded['wp:term']) || []);
    var m = ((p._embedded && p._embedded['wp:featuredmedia']) || [{}])[0] || {}, sz = (m.media_details && m.media_details.sizes) || {};
    return {
      s: p.slug, t: txt(p.title.rendered), d: p.date.slice(0, 10),
      c: (terms.filter(function (x) { return x.taxonomy === 'category'; })[0] || {}).name || '',
      g: terms.filter(function (x) { return x.taxonomy === 'post_tag'; }).map(function (x) { return txt(x.name); }),
      i: ((sz.medium_large || sz.large || sz.full || {}).source_url) || m.source_url || '',
      big: ((sz.large || sz.full || {}).source_url) || m.source_url || '',
      alt: m.alt_text || '', html: p.content && p.content.rendered, ex: p.excerpt && txt(p.excerpt.rendered.replace(/<[^>]+>/g, ''))
    };
  }
  // lista atualizada (posts novos aparecem sem mexer no site); se o WordPress não responder, fica a lista salva
  function refresh(cb) {
    fetch(API + 'posts?per_page=100&_embed=wp:featuredmedia,wp:term&_fields=date,slug,title,_links,_embedded')
      .then(function (r) { if (!r.ok) throw r; return r.json(); })
      .then(function (j) { if (j && j.length) cb(j.map(fromWP)); })
      .catch(function () {});
  }
  return { API: API, esc: esc, data: data, link: link, fromWP: fromWP, refresh: refresh };
})();
