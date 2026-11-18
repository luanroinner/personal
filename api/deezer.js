// Procura uma faixa no catálogo público do Deezer e devolve BPM, link e prévia de 30 s.
module.exports = async (req, res) => {
  const q = String((req.query || {}).q || '').slice(0, 200).trim();
  if (!q) return res.status(400).json({ error: 'Informe q' });
  try {
    const s = await (await fetch(`https://api.deezer.com/search?limit=5&q=${encodeURIComponent(q)}`)).json();
    const hit = (s.data || []).find(t => t.preview) || (s.data || [])[0];
    if (!hit) return res.status(404).json({ error: 'Não encontrada no Deezer' });
    let bpm = 0;
    try { bpm = (await (await fetch(`https://api.deezer.com/track/${hit.id}`)).json()).bpm || 0; } catch (e) {}
    res.setHeader('Cache-Control', 's-maxage=86400');
    res.json({
      id: hit.id, title: hit.title, artist: hit.artist && hit.artist.name,
      bpm, preview: hit.preview || '', link: hit.link, cover: hit.album && hit.album.cover_small
    });
  } catch (e) {
    res.status(502).json({ error: String(e && e.message || e) });
  }
};
