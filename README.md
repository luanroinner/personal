# Crate

Ferramenta para DJs, que roda inteira no navegador:

- **Analisar:** arraste arquivos de áudio para estimar BPM e tom (Camelot). Os arquivos não saem do seu computador.
- **Playlist:** edição direta na tabela, aviso de transições com choque de tom ou salto de BPM, "Ordenar mix" harmônico, links de compra (Beatport, Bandcamp, Traxsource) e exportação em TXT, CSV ou M3U.
- **Roda Camelot:** clique em um tom para ver para quais tons dá para mixar.
- **Como baixar:** os caminhos legais para comprar ou baixar faixas.

## Rodar localmente

Abra o `index.html` no navegador. Não tem build nem dependências.

## Publicar

- **GitHub Pages:** Settings → Pages → Source: `main` / root.
- **Vercel:** importe o repositório; não precisa de configuração.

## Novidades

- **Sets do YouTube:** cole o link de um set; o Crate lê a tracklist (descrição ou comentários), busca cada faixa no Deezer e analisa a prévia de 30 s (BPM, tom e estilo).
- **IA de estilo e clima:** Essentia.js com modelos do MTG/UPF (400 estilos da Discogs + dançabilidade, energia, alegria, relax, melancolia).
- **Parecidas:** escolha uma faixa e veja as mais parecidas em som e mixabilidade; monte um set a partir dela.

### Configuração

- Variável de ambiente `YOUTUBE_API_KEY` na Vercel (YouTube Data API v3).
- Funções em `api/` rodam na Vercel (`yt`, `deezer`, `preview`).

### Licenças

- Essentia.js: AGPL-3.0.
- Modelos em `models/`: CC BY-NC-SA 4.0 (MTG/UPF), somente uso não comercial. Veja `models/LICENSE`.
