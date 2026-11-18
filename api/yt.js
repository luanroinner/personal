// Busca dados de um vídeo (título, descrição, comentários) ou pesquisa vídeos no YouTube.
// Usa a variável de ambiente YOUTUBE_API_KEY configurada na Vercel.
const API = 'https://www.googleapis.com/youtube/v3/';

module.exports = async (req, res) => {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return res.status(500).json({ error: 'YOUTUBE_API_KEY não configurada na Vercel' });
  const { id, q } = req.query || {};
  try {
    if (id) {
      if (!/^[\w-]{6,20}$/.test(id)) return res.status(400).json({ error: 'id inválido' });
      const r = await fetch(`${API}videos?part=snippet&id=${id}&key=${key}`);
      const j = await r.json();
      if (j.error) return res.status(502).json({ error: j.error.message });
      if (!j.items || !j.items.length) return res.status(404).json({ error: 'Vídeo não encontrado' });
      const s = j.items[0].snippet;
      let comments = [];
      try {
        const c = await fetch(`${API}commentThreads?part=snippet&videoId=${id}&order=relevance&maxResults=30&textFormat=plainText&key=${key}`);
        const cj = await c.json();
        comments = (cj.items || []).map(i => i.snippet.topLevelComment.snippet.textOriginal || '');
      } catch (e) { /* comentários desativados */ }
      res.setHeader('Cache-Control', 's-maxage=86400');
      return res.json({ id, title: s.title, channel: s.channelTitle, description: s.description || '', comments });
    }
    if (q) {
      const r = await fetch(`${API}search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(String(q).slice(0, 200))}&key=${key}`);
      const j = await r.json();
      if (j.error) return res.status(502).json({ error: j.error.message });
      res.setHeader('Cache-Control', 's-maxage=3600');
      return res.json({ items: (j.items || []).map(i => ({ id: i.id.videoId, title: i.snippet.title, channel: i.snippet.channelTitle })) });
    }
    res.status(400).json({ error: 'Informe id ou q' });
  } catch (e) {
    res.status(502).json({ error: String(e && e.message || e) });
  }
};
