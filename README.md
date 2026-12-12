# Treinamento Institucional Interativo — Novos Policiais (FiveM Roleplay)

Aplicação interativa widescreen **16:9 (1920x1080)** com estética cinematográfica institucional, narração em português brasileiro (`pt-BR`), legendas sincronizadas, trilha sonora instrumental, 16 módulos completos, explorador interativo do Discord, 8 simulações práticas e avaliação final obrigatória com 15 questões (nota mínima configurável — padrão 80%).

## Como Executar

Para garantir o carregamento completo dos arquivos de áudio em todos os navegadores modernos, abra a pasta via servidor HTTP local:

```bash
cd treinamento_policial_fivem
python3 -m http.server 8080
```

Depois acesse no navegador: `http://localhost:8080`

## Estrutura do Projeto

- `index.html` — Interface principal 16:9 com player cinematográfico e controles funcionais.
- `css/styles.css` — Estilização institucional moderna, animações suaves e responsividade.
- `js/data.js` — Conteúdo integral dos 16 módulos, regras de consulta rápida, 12 canais do Discord, 8 situações práticas e 15 questões da avaliação final.
- `js/app.js` — Motor interativo (áudio, ducking da trilha, legendas sincronizadas, navegação, busca de regras, quizzes e correção automática).
- `assets/images/` — 8 cenas 16:9 em estilo GTA V/FiveM (neutras, sem brasões ou logotipos reais).
- `assets/audio/` — 15 faixas de narração em português brasileiro (`mod_01.mp3` a `mod_16.mp3`) + trilha instrumental (`bgm_institucional.mp3`).
- `docs/roteiro_narracao.md` — Roteiro integral de narração.
- `docs/storyboard_cenas.md` — Storyboard e descrição visual de todas as cenas.
- `docs/legendas_completas.srt` — Arquivo de legendas sincronizadas em formato SubRip (`.srt`).
- `docs/instrucoes_exportacao_video.md` — Guia passo a passo para exportação em vídeo MP4 1080p.
- `docs/sugestoes_lacunas_regulamento.md` — Sugestões separadas de lacunas para aprovação do administrador.
