# Instruções para Exportação em Vídeo (MP4 • 1920x1080 • 16:9)

A aplicação entregue em `index.html` funciona como uma **experiência interativa completa** diretamente no navegador (com narração em português brasileiro, legendas sincronizadas, trilha instrumental, quizzes e avaliação final).

Caso deseje gerar também um **arquivo de vídeo linear em MP4 (Full HD 1920x1080, 16:9)** para publicação no YouTube, Discord ou exibição em tela cheia, siga uma das duas opções abaixo:

---

## Opção 1 — Gravação Direta com OBS Studio (Recomendada, Sem Código)

1. Abra um servidor local na pasta do projeto (para evitar restrições de áudio local do navegador):
   ```bash
   cd treinamento_policial_fivem
   python3 -m http.server 8080
   ```
2. Acesse `http://localhost:8080` no Google Chrome ou Microsoft Edge.
3. Clique no botão **Tela Cheia (`⛶`)** no canto superior direito do player.
4. No **OBS Studio**:
   - Configure **Configurações → Vídeo → Resolução de Base e Saída:** `1920x1080` a `30 fps` ou `60 fps`.
   - Adicione a fonte **Captura de Janela** (ou **Captura de Tela**) apontando para o navegador.
   - Em **Configurações → Saída → Gravação**, selecione formato `MP4` (ou `MKV` com remux automático para `MP4`), encoder `NVENC H.264` ou `x264`, bitrate `8000 kbps`.
5. Clique em **Iniciar Gravação**, pressione **Iniciar Narração e Trilha** no Módulo 01 e avance pelos módulos conforme cada narração terminar.
6. Para incorporar legendas selecionáveis no vídeo exportado, utilize o arquivo pronto `docs/legendas_completas.srt` diretamente no YouTube ou em seu editor (Premiere, DaVinci Resolve, CapCut).

---

## Opção 2 — Renderização Automatizada de Áudio + Slides via FFmpeg

Todos os arquivos de mídia já estão organizados em `assets/images/` e `assets/audio/`. Para unir a narração de qualquer módulo com sua cena de fundo em um clipe MP4 1920x1080 (exemplo para o Módulo 01):

```bash
ffmpeg -loop 1 -i assets/images/scene_01_abertura.jpg \
  -i assets/audio/mod_01.mp3 \
  -i assets/audio/bgm_institucional.mp3 \
  -filter_complex "[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080[v];[2:a]volume=0.15,aloop=loop=-1:size=2e+09[bgm];[1:a][bgm]amix=inputs=2:duration=first:dropout_transition=2[a]" \
  -map "[v]" -map "[a]" \
  -c:v libx264 -tune stillimage -pix_fmt yuv420p -c:a aac -b:a 192k -shortest \
  modulo_01_1080p.mp4
```

Repita o padrão para os demais módulos (`mod_02.mp3` a `mod_16.mp3`) ou combine-os em um único arquivo final usando o filtro `concat` do FFmpeg e queime/anexe as legendas com `docs/legendas_completas.srt`.
