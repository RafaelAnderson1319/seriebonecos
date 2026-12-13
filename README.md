# Série Bonecos — Fábrica de Séries Animadas Interativas

Repositório **exclusivo para criação e produção de séries animadas curtas** (`1080×1920 @ 30fps`, até 1 minuto por episódio) voltadas para **Instagram Reels**, **TikTok** e **YouTube Shorts**, equipado com a **biblioteca técnica completa (`library/`)** dos 3 estilos validados:

1. **2D Chibi-Redondo (`chibi_round` — *"Olho Azul"*)** — estilo principal das séries de humor e fábula urbana (`render/blocky_engine.html`)
2. **2D Blocky Vetorial (`blocky` — *"Testa Zerada"*)** — retângulos arredondados, contorno monoline `#2A2633` e HUDs/carimbos (`render/blocky_engine.html`)
3. **Stickman-Cápsula 2.5D/3D (`stickman`)** — referência de humor físico e explicações visuais (`render/stage_maratona.html`)

> **Escopo Exclusivo:** Este repositório é dedicado **somente a séries episódicas** (temporadas, arcos contínuos, elenco fixo e participação da audiência). Vídeos avulsos não pertencem a este projeto. Consulte todas as travas automáticas em [PRODUCTION_RULES.md](PRODUCTION_RULES.md).

---

## Séries em Produção

| Série | Temporada | Estilo | Episódios Prontos | Pasta |
| :--- | :--- | :--- | :--- | :--- |
| **Zeca, o ET na CLT** | Temp. 1 (10 eps / 10 peças da nave) | `chibi_round` | Ep. 01 — *O Boleto* (com votação `A/B`) | `series/zeca_et_na_clt/` |

---

## Estrutura do Repositório

```text
seriebonecos/
├── README.md                                     # Visão geral do estúdio de séries
├── PRODUCTION_RULES.md                           # Regras permanentes obrigatórias para toda série/episódio
├── .gitignore                                    # Ignora MP4s pesados, node_modules/ e caches de build
├── library/                                      # Biblioteca técnica completa (3 estilos, expressões, curvas, áudio)
│   ├── INDEX.md                                  # Índice mestre da biblioteca
│   ├── library.json                              # Especificações estruturadas + regras permanentes em JSON
│   ├── 01_frame_by_frame_breakdowns/             # Decupagens de referência frame a frame
│   ├── 02_characters_lineart_and_expressions.md  # Anatomia + 22 expressões (EXP-01..22)
│   ├── 03_scenes_environments_colors_and_vfx.md  # Cenários, paletas HEX (PAL-01..06) e VFX
│   ├── 04_movements_cameras_and_transitions.md   # Atuação (ACT), câmeras (CAM) e transições (TRN)
│   ├── 05_narration_speech_audio_and_subtitles.md# Fórmula narrativa, perfil vocal, legendas e SFX
│   ├── 06_motion_graphs_and_curves.md            # 12 curvas de movimento (CRV-01..12)
│   ├── 07_estilo_2d_blocky_testa_zerada.md       # Guia completo do estilo 2D Blocky
│   └── 08_estilo_2d_chibi_olho_azul.md           # Guia completo do estilo 2D Chibi-Redondo
├── series/                                       # Bíblias, roteiros e planejamento das séries
│   ├── CANAL_MULTISERIES_INSTAGRAM.md            # Guia do perfil multi-séries (bios, @handles, avatar, estratégia)
│   └── zeca_et_na_clt/
│       ├── SERIE_BIBLIA_INSTAGRAM.md             # Bíblia da Temp. 1 (elenco + mapa dos 10 episódios)
│       └── ep01_o_boleto.md                      # Roteiro do Ep. 01 com votação interativa A/B
├── render/                                       # Motor de renderização focado em séries
│   ├── package.json                              # Dependências locais (msedge-tts, puppeteer-core)
│   ├── blocky_engine.html                        # Motor 2D ('chibi_round' e 'blocky') + cards A/B + tags de EP
│   ├── stage_maratona.html                       # Motor de referência 2.5D/3D ('stickman')
│   ├── auto_covers.cjs                           # Gerador automático pós-render (IG 3:4, TikTok 3:4, YT 9:16 + avatar)
│   ├── projects_zeca_s01.cjs                     # Cenas declarativas — Zeca, o ET na CLT (Temp. 1)
│   └── build_zeca_s01.cjs                        # Pipeline de build (TTS + trilha + MP4 <= 60s + auto-covers)
└── output/                                       # Capas, avatares, legendas virais e folhas de verificação
    ├── preview_estilo_chibi_round.png            # Referência visual do estilo chibi_round
    ├── verify_video_16_zeca_ep01_boleto.jpg      # Verificação visual 4×4 do Ep. 01
    ├── instagram/                                # Avatares 1080×1080 + capas 3:4 + legendas virais do Reels
    ├── tiktok/                                   # Capas 3:4 + legendas & hashtags virais do TikTok
    └── youtube/                                  # Capas 9:16 + títulos & hashtags virais do YouTube Shorts
```

---

## Como Renderizar um Episódio

1. Instale as dependências uma única vez dentro de `render/`:
   ```powershell
   cd render
   npm.cmd install
   ```
2. Execute o builder da série (requer `ffmpeg` no `PATH` e Chrome/Edge instalado):
   ```powershell
   node build_zeca_s01.cjs
   ```
3. O pipeline gera automaticamente:
   - Vídeo MP4 `1080×1920 @ 30fps` travado em **`<= 59.8s`** em `output/` (ignorado pelo Git)
   - Folha de verificação visual `4×4` (`output/verify_*.jpg`)
   - Capas automáticas em `output/instagram/` (`3:4`), `output/tiktok/` (`3:4`) e `output/youtube/` (`9:16`)

---

## Como Adicionar uma Nova Série

1. Crie uma nova pasta em `series/<slug_da_serie>/` com `SERIE_BIBLIA.md` (premissa, elenco fixo, estilo escolhido em `library/`, mapa de episódios e gancho recorrente) e `ep01_<titulo>.md`.
2. Crie `render/projects_<slug>_s01.cjs` e `render/build_<slug>_s01.cjs` importando `render/auto_covers.cjs`.
3. Renderize o Ep. 01, verifique a folha `4×4` e as 3 capas, atualize as legendas virais em `output/instagram/`, `output/tiktok/` e `output/youtube/`, e registre a série na tabela acima.
