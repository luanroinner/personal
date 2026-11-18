// Repassa a prévia de 30 s do Deezer para o navegador poder analisar o áudio.
// Só aceita endereços do CDN de prévias do Deezer.
module.exports = async (req, res) => {
  let u;
  try { u = new URL(String((req.query || {}).u || '')); } catch (e) { return res.status(400).json({ error: 'URL inválida' }); }
  if (u.protocol !== 'https:' || !/(^|\.)dzcdn\.net$/.test(u.hostname)) return res.status(400).json({ error: 'Origem não permitida' });
  try {
    const r = await fetch(u.toString());
    if (!r.ok) return res.status(r.status).json({ error: 'Prévia indisponível' });
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length > 3 * 1024 * 1024) return res.status(413).json({ error: 'Arquivo grande demais' });
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 's-maxage=86400');
    res.end(buf);
  } catch (e) {
    res.status(502).json({ error: String(e && e.message || e) });
  }
};
