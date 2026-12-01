# m0NESY — Player Profile

Projeto escolar de aplicação web sobre Ilya “m0NESY” Osipov.

## Requisitos
- Node.js 18 ou superior
- npm

## Como executar
1. Extraia o arquivo ZIP.
2. Abra a pasta do projeto no VS Code.
3. Abra o terminal nessa pasta.
4. Execute `npm install`.
5. Execute `npm start`.
6. Acesse `http://localhost:3000` no navegador.

O arquivo `messages.db` será criado automaticamente quando o servidor iniciar. As mensagens enviadas pelo formulário são armazenadas na tabela `messages`.

## Arquivos
- `index.html`: estrutura das seções e componentes.
- `style.css`: identidade visual, CSS Grid, Flexbox e media queries.
- `script.js`: carrinho, modal, menu mobile e envio do formulário.
- `server.js`: servidor Express e rota POST `/api/contact`.
- `schema.sql`: estrutura da tabela de mensagens.

## Como conferir as mensagens
Com o SQLite instalado, abra o banco `messages.db` e execute:
```sql
SELECT * FROM messages ORDER BY created_at DESC;
```

## Observações sobre os dados
As estatísticas exibidas são uma fotografia dos dados de carreira apresentados na HLTV consultada em 25/11/2026: 992 mapas, Rating 2.0 de 1.25, KAST de 74.9%, ADR de 80.2, KPR de 0.79, DPR de 0.59 e 52% de headshots. Estatísticas podem mudar.

Os valores dos quatro itens digitais demonstrativos (pôsteres, cards e wallpaper) são fictícios e servem somente para demonstrar o carrinho no trabalho escolar. O botão de finalizar pedido não realiza compra nem transação real.

## Fontes consultadas
- HLTV — Perfil do jogador: https://www.hltv.org/player/19230/m0nesy
- HLTV — Estatísticas: https://www.hltv.org/stats/players/19230/m0nesy
- HLTV — Perfil/documentário e trajetória: https://www.hltv.org/news/44847/esl-release-m0nesy-player-profile-ahead-of-iem-cologne-majors-stage-3
- Liquipedia — Histórico de equipes: https://liquipedia.net/counterstrike/M0NESY

Site não oficial, criado para fins educacionais. Não possui vínculo com o jogador, HLTV, Valve ou Team Falcons.
