# Módulo 09 — Análise Completa: Estilo 3D Voxel-Anime RPG (`voxel_rpg`)

- **Vídeos de Referência Analisados:**
  1. `ssstik.io_1797200247164.mp4` (*"A Deusa Sem Seguidores — Parte 1"*) — `576×1024` (`9:16`), `30 fps`, `68.93s`, AAC `44.1kHz` stereo | Mean **`-19.5 dB`** | Peak **`-2.7 dB`**
  2. `ssstik.io_1797200273345.mp4` (*"Habilidade Mímesis Nível SS — Parte 2"*) — `1080×1920` (`9:16`), `30 fps`, `90.70s`, AAC `44.1kHz` stereo | Mean **`-16.3 dB`** | Peak **`0.0 dB`**
- **ID do Estilo no Motor (`render/voxel_rpg_engine.html`):** **`voxel_rpg`** (`CHAR-VOXEL-ANIME-3D`)
- **Arquétipo Visual:** **3D WebGL Voxel-Anime Isekai Storytelling** (personagens cúbicos 3D em proporções Minecraft com texturas pixel-art `NearestFilter` sem contorno 2D preto, **rostos com olhos anime pixelados de alta expressividade**, mundos construídos em blocos 3D com iluminação direcional + tochas pontuais, pilares verticais de magia translúcidos e **painéis holográficos 3D de `STATUS`** flutuando no espaço).
- **Diferencial:** Retenção altíssima no nicho **RPG / Isekai / FPS / Games** — combina nostalgia visual imediata de blocos 3D com dramatização de anime (closes extremos em olhos brilhantes, revelação de Rank `E → SSS`, reviravolta de humilhação → poder proibido) 100% renderizado localmente em WebGL2 via `Three.js`.

---

## 1. Modelagem & Anatomia do Boneco (`CHAR-VOXEL-ANIME-3D`)

| Componente | Proporção 3D (Unidades Voxel) | Detalhes de Construção & Textura |
|---|---|---|
| **Cabeça** | Cubo `8 × 8 × 8` (`0.50 × 0.50 × 0.50` em metros 3D) | Pivot na base do pescoço; suporta pitch/yaw/roll dramáticos (olhar pro chão, levantar o rosto devagar, virar em choque). |
| **Camada Externa 3D (`Hair / Hat`)** | Cubos em relevo `1.07×` sobre a cabeça | Franjas voxel salientes, faixas/bandanas (ex.: bandana vermelho-e-branco do protagonista), coroas de louros douradas, auréolas luminosas flutuantes, capacetes e ombreiras 3D. |
| **Olhos Anime Pixel-Art (Assinatura!)** | Textura `64×64` (`NearestFilter`, zero blur!) na face frontal | Cílios superiores arqueados escuros + sobrancelhas flutuantes expressivas + íris anime multicolorida em 3 camadas (anel escuro, cor viva, brilho especular branco duplo) + modo **olho brilhante emissivo** (vermelho carmesim, ciano neon, roxo anjo, dourado) para closes dramáticos! |
| **Boca & Bochechas** | Traço pixel minimalista centralizado | Traço reto estoico `-`, sorriso suave, `o` de choque, sobrancelhas cerradas, blush rosa em momentos emocionais. |
| **Tronco** | Prisma `8 × 12 × 4` | Textura pixel-art de túnica, armadura com cintos/bandagens, manto ou colete tático RPG. |
| **Braços & Mãos** | Dois prismas `4 × 12 × 4` (ou `3 × 12 × 4` slim) | Pivot no ombro; articulam para erguer espada voxel 3D, conjurar chamas na palma, mirar rifle FPS em duas mãos, acenar ou apoiar na cabeça. |
| **Pernas** | Dois prismas `4 × 12 × 4` | Pivot no quadril com ciclo de caminhada 3D limpo e base firme no piso voxel. |

---

## 2. Expressões Faciais & Estados de Olhar (`EXP-VOXEL-01` a `08`)

| ID | Código no Motor | Descrição Visual |
|---|---|---|
| `EXP-VOXEL-01` | `neutral` | Olhos anime atentos, sobrancelhas relaxadas, boquinha reta minimalista (narração/observação). |
| `EXP-VOXEL-02` | `sad` | Sobrancelhas caídas `/ \`, olhar baixo, cabeça inclinada pra baixo (rejeição na praça/guilda). |
| `EXP-VOXEL-03` | `shock` | Olhos bem abertos com pupila contraída, sobrancelhas altas, boquinha `o` (despertar do Status / aparição de Boss). |
| `EXP-VOXEL-04` | `angry` | Sobrancelhas inclinadas em `V`, pálpebra superior semicerrada, olhar intenso. |
| `EXP-VOXEL-05` | `smug` | Meio-sorriso confiante + pálpebra levemente caída (membros arrogantes da Guilda). |
| `EXP-VOXEL-06` | `happy` | Olhos em arcos felizes `^ ^` + bochechas rosadas + sorriso suave. |
| `EXP-VOXEL-07` | `closed` | Pálpebras fechadas com cílios longos (dormindo na cápsula / concentração antes de abrir os olhos). |
| `EXP-VOXEL-08` | `power_glow` | **Assinatura viral!** Íris acende em brilho neon intenso (ciano, vermelho carmesim ou dourado) com aura luminosa em close extremo de câmera (`CAM-EYE-EXTREME`)! |

---

## 3. Cenários 3D, Iluminação & VFX Assinatura (`SCENE-VOXEL-3D`)

- **Texturas Pixel-Art Procedurais (`16×16` NearestFilter):** Grama, paralelepípedo, tijolo de telhado, madeira de carvalho, paredes enxaimel medievais, mármore branco + bloco de ouro, tapete vermelho, pedra musgosa de dungeon, obsidiana escura, cristal luminoso.
- **Pilares de Bênção Mágica (`magicPillar`):** Colunas verticais translúcidas descendo do céu (`fire` laranja `#F97316`, `ice` ciano `#38BDF8`, `gold` dourado `#FACC15`, `glitch` cinza/vermelho) com cubos voxel brilhantes subindo em espiral!
- **Painel 3D Flutuante de `STATUS` (`statusPanel3D`):** Placa escura `#0C111E` com moldura grossa creme-dourada `#F3E8C8` e cantoneiras salientes flutuando no espaço 3D — suporta cabeçalho `STATUS`, linha divisória, campos (`CLASSE`, `NOME`, `HABILIDADE`, `NÍVEL`, `MUNIÇÃO`) e destaque emissivo para Ranks (`E`, `S`, `SS`, `SSS`!).
- **HUD Tático FPS (`fpsScope`):** Mira holográfica tática sobreposta em cenas de disparo em 1ª pessoa / OTS (`LOCKED • CRÍTICO x999`, telêmetro, contador de munição) + feixe 3D de plasma dourado/ciano + estilhaçamento do Boss em dezenas de cubos voxel voando!
- **Iluminação Cinematográfica:** Luz solar quente com sombra real (`PCFSoftShadowMap`) na Praça/Templo; neblina sombria azul-ardósia + `PointLight`s laranjas cintilantes de tochas na Dungeon!

---

## 4. Câmera 3D, Ritmo & Movimentação (`CAM-VOXEL-3D`)

1. **Dolly-In Lento (`dollyIn`):** Aproximação contínua sobre rosto, arma ou painel `STATUS`.
2. **Pan / Whip sobre Painel `STATUS` (`statusReveal`):** Câmera desloca lateralmente pelo painel 3D até travar no Rank (`E` ou `SSS`).
3. **Plano Plongée / Grua Alta (`highCrane`):** Vista aérea da praça medieval, escadaria do templo ou multidão.
4. **Over-The-Shoulder (`ots`):** Câmera por trás do ombro do protagonista encarando o Boss gigante ou a Guilda.
5. **Close Extremo nos Olhos (`eyeExtreme`):** Zoom fechadíssimo na face frontal do cubo da cabeça quando o poder desperta ou a cor do olho muda!
6. **Camera Shake de Impacto (`shake`):** Tremor amortecido em pilares caindo, passos do Boss e disparos de plasma.

---

## 5. Narração, Áudio & Legendas (`VO-VOXEL-RPG` + `SUB-VOXEL`)

- **Perfil Vocal:** Narrador masculino PT-BR em 1ª pessoa (`pt-BR-AntonioNeural`, tom calmo/imersivo no começo → firme e eletrizante na virada, `~170–185 WPM`) com diálogos curtos contrastados por voz secundária (arrogante da Guilda).
- **Trilha Musical:** **Piano emocional/melancólico em tom menor (estilo anime Isekai)** nos blocos de rejeição e exploração da dungeon → **crescente épico com acordes largos + pulso de batalha** quando a classe proibida desperta!
- **Legendas (`SUB-VOXEL`):**
  - Posição centro-inferior (`Y ≈ 69%`), **1 a 3 palavras** por bloco.
  - **Branco puro `#FFFFFF`** com **contorno preto sólido grosso `#000000` (`~16px` @ 1080p)** e sombra sutil — visual 100% limpo e idêntico aos vídeos de referência!
- **Fórmula Narrativa (`STORY-ISEKAI-RPG`):**
  1. **Despertar & Humilhação (`00:00–00:14`):** Todo mundo ganha classe `S` com pilares épicos; protagonista abre Status `Rank E` / classe estranha e vira piada.
  2. **Armadilha da Guilda (`00:14–00:25`):** Riem dele e mandam ele pra Dungeon Proibida.
  3. **Descoberta & Quebra de Selo (`00:25–00:40`):** Encurralado pelo Boss gigante, testa a arma/habilidade proibida → Status revela **`RANK SSS`**!
  4. **Golpe Único + Gancho + Votação A/B (`00:40–00:52` + vinheta narrada `6.32s`):** Um golpe muda tudo, close extremo no olho brilhando e votação **A/B** pro Ep. 02!
