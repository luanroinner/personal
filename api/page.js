// Serve o index.html direto do GitHub, para o site atualizar a cada push
// mesmo sem a Vercel estar ligada ao repositório.
const SRC = 'https://raw.githubusercontent.com/luanroinner/crate/main/index.html';

module.exports = async (req, res) => {
  try {
    const r = await fetch(SRC, { headers: { 'Cache-Control': 'no-cache' } });
    if (!r.ok) throw new Error('GitHub respondeu ' + r.status);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=600');
    res.end(await r.text());
  } catch (e) {
    res.status(502).setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Não foi possível carregar o Crate: ' + (e && e.message || e));
  }
};
