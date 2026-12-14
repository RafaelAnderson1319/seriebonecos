# Regras Permanentes de Produção — Série Bonecos (Exclusivo para Séries)

Estas regras se aplicam **automaticamente a toda série e todo episódio gerado neste repositório**, independentemente do estilo escolhido (`chibi_round`, `blocky` ou `stickman`):

1. **Escopo Exclusivo de Séries Animadas:**
   - Este repositório serve **somente para criar séries episódicas** (com pasta própria em `series/<slug_da_serie>/`, bíblia de temporada, elenco recorrente e continuidade entre episódios).
   - Não misturar vídeos avulsos/soltos neste repositório.

2. **Duração Padrão (`<= 60s`):**
   - Todos os episódios devem ter duração máxima de **até 1 minuto (`<= 59.8s`)**, alvo ideal entre **`52s` e `57s`**, com trava automática no script de build antes de renderizar os frames.

3. **Final Interativo com Votação `A/B` (Padrão das Séries):**
   - Sempre que possível, encerrar o episódio com uma **escolha rápida para a audiência** (`choiceCards` no `blocky_engine.html`: Opção **A** vs Opção **B**) decidindo o rumo do próximo episódio nos comentários.

4. **Geração Automática de Thumbnails Pós-Render (Obrigatório!):**
   - Assim que **qualquer episódio** terminar de ser gerado, o pipeline deve gerar **automaticamente** suas capas oficiais via [`render/auto_covers.cjs`](render/auto_covers.cjs):
     - **Instagram Reels (`9:16` — `1080×1920`, com todo texto e personagens na zona segura central `3:4` `y=240..1680` para não cortar nem no upload do Reels nem no grid do perfil!):** `output/instagram/capa_instagram_<slug>.png`
     - **TikTok (`3:4` — `1080×1440`):** `output/tiktok/capa_tiktok_<slug>.png`
     - **YouTube Shorts (`9:16` — `1080×1920`):** `output/youtube/capa_youtube_<slug>.png`

5. **Legendas Virais para Instagram Reels (Obrigatório em Todo Episódio!) + TikTok/YouTube:**
   - **Todo episódio gerado** deve incluir automaticamente uma **legenda otimizada para viralizar no Instagram Reels** (salva em `output/instagram/legendas_e_hashtags_instagram.md` e entregue pronta para copiar), seguindo os **5 gatilhos do algoritmo**:
     1. **Linha 1 — Gancho antes do *"mais..."* (até ~90 caracteres):** frase de impacto, absurdo ou identificação imediata para segurar *watch time* e *rewatch*.
     2. **Tag da Série + Episódio:** identificação clara para perfil multi-séries (ex.: `Zeca, o ET na CLT • EP. 01 — O Boleto`).
     3. **Gatilho de Comentário (1 segundo):** votação `🅰️` vs `🅱️` ou pergunta direta respondível em 1 palavra/emoji.
     4. **Gatilho de Compartilhamento no Direct (*Sends/Reach* — sinal nº 1 do Reels):** *"Manda pro seu amigo que..."* + convite para seguir e acompanhar as séries.
     5. **Comentário Fixado + 8–12 Hashtags Virais:** comentário pronto para fixar logo após publicar + mix equilibrado de alcance, nicho de animação e tema do episódio.
   - Manter também atualizados os arquivos de publicação em:
     - `output/instagram/legendas_e_hashtags_instagram.md`
     - `output/tiktok/legendas_e_hashtags_tiktok.md`
     - `output/youtube/legendas_e_hashtags_youtube.md`

6. **Verificação Visual Obrigatória:**
   - Gerar folha de verificação `4×4` (`output/verify_<id>.jpg`) e inspecionar visualmente os frames e as 3 capas antes da entrega.

7. **Estilos Disponíveis na Biblioteca (`library/`):**
   - `'chibi_round'` — 2D Chibi-Redondo (*"Olho Azul"* / *"Nesta Cidade..."*) — `library/08_estilo_2d_chibi_olho_azul.md`
   - `'blocky'` — 2D Blocky Vetorial (*"Testa Zerada"* / `@doutornox`) — `library/07_estilo_2d_blocky_testa_zerada.md`
   - `'voxel_rpg'` — 3D Voxel-Anime RPG / FPS (`render/voxel_rpg_engine.html`, Three.js WebGL2) — `library/09_estilo_3d_voxel_anime_rpg.md`
   - `'stickman'` — Stickman-Cápsula 2.5D/3D (`render/stage_maratona.html`) — `library/02_characters_lineart_and_expressions.md`

8. **Vinheta Separada e Narrada de Encerramento (`Curte • Comenta • Segue` — Obrigatório em Todo Vídeo!):**
   - Gerada como **vídeo separado e reutilizável** via [`render/build_outro_cta.cjs`](render/build_outro_cta.cjs) (`output/outro_curte_comenta_segue.mp4`, `~6.3s`, `1080×1920 @ 30fps`, `drawFullOutroCta`) com **locução PT-BR narrada** sincronizada ao milissegundo com a mãozinha clicando em tela cheia:
     1. **❤️ `CURTE O VÍDEO` → `CURTIDO!`** (explosão de corações + `pop` SFX na palavra *"like"*)
     2. **💬 `COMENTA A OU B` → `COMENTA AÍ!`** (balão `A/B` + brilhos + `pop` SFX na palavra *"comenta"*)
     3. **➕ `SEGUIR O PERFIL` → `SEGUINDO ✓`** (transformação verde + confete em tela cheia + `tada` SFX na palavra *"segue"*)
   - Todo script `build_<serie>_s01.cjs` importa `ensureNarratedOutro` / `appendNarratedOutro` e **anexa automaticamente** esse vídeo narrado logo após o episódio principal (mantendo a soma `episódio + outro <= 59.8s`; use `--no-outro` apenas se quiser exportar o episódio bruto separado).
