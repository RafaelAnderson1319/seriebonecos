# Stickman 3D Explainer Library — Índice Mestre

Biblioteca completa de engenharia reversa frame a frame baseada nos **3 vídeos de referência** analisados (`Target Fixation`, `Clothoid Roller Coaster Loop` e `Railroad Thermal Expansion Gaps`), estruturada para reproduzir com fidelidade máxima esse estilo de **Shorts/Reels Explicativos 2.5D/3D com Personagens Stickman-Cápsula**.

---

## Resumo Técnico Validado (Média dos 3 Vídeos)

| Parâmetro | Especificação Validada |
|---|---|
| **Formato / Aspect Ratio** | Vertical `9:16` (referências em `360×640`, produção alvo `1080×1920`) |
| **Frame Rate** | `30 fps` constante |
| **Duração Alvo** | `59s – 65s` (média `62.6s`) |
| **Estilo Visual Central** | Mundo 3D estilizado (Blender/Unreal/Unity toon-PBR) + personagens 2D/2.5D (cabeça circular branca + tronco cápsula + braços/pernas palito pretos + contorno espesso escuro) usando acessórios 3D |
| **Ritmo de Câmera & Cortes** | **Câmera 3D contínua + Cross-Dissolves curtos (`0.25s–0.30s`)** em vez de cortes secos picotados; transições narrativas criativas (Zoom na Pupila, Voo FPV, Limpador de Para-brisa) |
| **Fórmula Narrativa** | 6 Atos padronizados: Hook *in medias res* (`0–3.5s`) → Ponte `"You see..."` (`3.5–11s`) → Escalada/Sabotagem (`11–35s`) → Gancho/Clímax (`35–42s`) → Explicação Física/Psicológica visual (`42–57s`) → Payoff Explosivo/Cômico (`57–65s`) |
| **Áudio & Mixagem** | Mean `-16.8` a `-17.0 dB` / Peak `-2.0` a `-2.2 dB` / **0 pausas de silêncio morto** (trilha narrativa contínua + Foley sincronizado a cada beat) |
| **Legendas** | Centro-inferior (`~75%` Y), 1–3 palavras por bloco, sans-serif extra-bold branca (`#FFFFFF`) com contorno preto grosso (`#000000`), sem fundo/pill |

---

## Mapa dos Módulos da Biblioteca

1. **[01_frame_by_frame_breakdowns/](01_frame_by_frame_breakdowns/)** — Decupagem completa segundo a segundo + transcrição integral:
   - [video1_target_fixation.md](01_frame_by_frame_breakdowns/video1_target_fixation.md) (`59.48s` — Árvore Solitária & Fixação de Alvo)
   - [video2_rollercoaster_loop.md](01_frame_by_frame_breakdowns/video2_rollercoaster_loop.md) (`63.21s` — Loop Clotoide da Montanha-Russa)
   - [video3_railroad_gaps.md](01_frame_by_frame_breakdowns/video3_railroad_gaps.md) (`65.22s` — Dilatação Térmica nos Trilhos de Trem)
2. **[02_characters_lineart_and_expressions.md](02_characters_lineart_and_expressions.md)** — Anatomia, proporções, traço/contorno, rigging híbrido 2D/3D, catálogo de **22 expressões faciais (`EXP-01` a `EXP-22`)** e regras de micro-animação (piscadas, máscaras de pálpebra, rastreamento ocular, lip-sync, shaders de raiva/roxo).
3. **[03_scenes_environments_colors_and_vfx.md](03_scenes_environments_colors_and_vfx.md)** — Composição em camadas (FG/MG/BG), arquétipos de cenários 3D, paletas HEX reais por clima/atmosfera, props & Easter eggs cômicos, iluminação, shaders de calor/neon e partículas (explosões, fumaça, raios, god-rays).
4. **[04_movements_cameras_and_transitions.md](04_movements_cameras_and_transitions.md)** — Catálogo de atuação corporal (`ACT-01` a `ACT-16`), coreografia de câmera 3D (`CAM-01` a `CAM-10`) e transições assinatura (`TRN-01` a `TRN-09`).
5. **[05_narration_speech_audio_and_subtitles.md](05_narration_speech_audio_and_subtitles.md)** — Estrutura de roteiro em 6 atos, cadência de fala (WPM), atuação de diálogo vs narrador, especificação exata de legendas (`SUB-01`), trilha musical e catálogo de Foley/SFX (`SFX-01` a `SFX-14`).
6. **[06_motion_graphs_and_curves.md](06_motion_graphs_and_curves.md)** — Gráficos de movimento, curvas de velocidade e easing (`CRV-01` a `CRV-12`) medidos em micro-extração de 10fps dos vídeos + seção pronta para importar os presets do artefato **Editor de Curvas** assim que o conteúdo for liberado/compartilhado.
7. **[07_estilo_2d_blocky_testa_zerada.md](07_estilo_2d_blocky_testa_zerada.md)** — Engenharia reversa completa do vídeo de referência 2D vetorial *blocky* (`Testa Zerada`): personagens modulares de retângulos arredondados, traçado monoline `#2A2633`, painéis/HUD na testa, tipografia com destaque por cor, multi-voz PT-BR e micro-animações 2D.
8. **[08_estilo_2d_chibi_olho_azul.md](08_estilo_2d_chibi_olho_azul.md)** — Engenharia reversa completa do estilo **2D Chibi-Redondo ("Olho Azul" / "Nesta Cidade...")** (`chibi_round`): cabeça redonda larga com orelhas, olhos azuis grandes em 4 camadas com duplo brilho, braços tubulares curvos *rubber-hose*, pernas separadas com sapatos meia-lua, contorno `#2C3144`, vinheta + desfoque DOF de fundo, narração em 1ª pessoa de fábula urbana e legendas `SUB-CHIBI` com palavra ativa em amarelo `#FDE047`.
9. **[09_estilo_3d_voxel_anime_rpg.md](09_estilo_3d_voxel_anime_rpg.md)** — Engenharia reversa completa do estilo **3D Voxel-Anime RPG / FPS** (`voxel_rpg`): modelagem 3D em blocos estilo Minecraft com olhos anime pixel-art expressivos (`64×64 NearestFilter`), painéis 3D flutuantes de `STATUS`, pilares verticais de magia, câmera 3D dinâmica com closes extremos nos olhos brilhantes, legendas `SUB-VOXEL` brancas com contorno preto grosso e trilha de piano emocional RPG → épico.
10. **[library.json](library.json)** — Base estruturada em JSON para automação de roteiros, storyboards e scripts de animação.

---

## Evidências Extraídas (Auditoria Local)

Todos os dados brutos, metadados `ffprobe`, folhas de contato 2fps e micro-sequências 10fps estão em:
- `../analysis/extracted/summary.json`
- `../analysis/extracted/video1_target_fixation/sheet_01.jpg` … `sheet_06.jpg`
- `../analysis/extracted/video2_rollercoaster_loop/sheet_01.jpg` … `sheet_07.jpg`
- `../analysis/extracted/video3_railroad_gaps/sheet_01.jpg` … `sheet_07.jpg`
- `../analysis/extracted/micro/` (`v1_pupil_transition.jpg`, `v1_rage_chop.jpg`, `v2_wallet_expressions.jpg`, `v3_hat_pop_and_blink.jpg`)
