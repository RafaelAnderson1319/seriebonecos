# Módulo 03 — Cenários 3D, Composição, Paletas de Cores & VFX

Este módulo cataloga a construção de cenários, camadas de profundidade, paletas de cores reais extraídas e efeitos visuais (shaders e partículas) dos 3 vídeos de referência.

---

## 1. Arquitetura de Composição em 3 Camadas (`SCENE-LAYERS`)

Todo plano respeita uma separação visual cristalina para que a silhueta branca-e-preta do personagem nunca se perca no fundo:

1. **Primeiro Plano (Foreground — FG):** Grama estilizada com lâminas individuais, asfalto com faixas duplas amarelas, cascalho 3D com pedrinhas coloridas, painéis de carro em POV, guarda-corpo, trilhos em perspectiva convergente. Serve para dar **sensação de velocidade e paralaxe**.
2. **Plano Médio (Midground — MG — Palco de Ação):** Onde atuam os personagens Stickman e o "objeto-herói" da história (a Árvore Solitária + Seta Neon, o Loop da Montanha-Russa, a Junta do Trilho + Caixa de Ferramentas). Iluminação direta e sombras projetadas nítidas no chão ancoram os personagens 2.5D no espaço 3D!
3. **Plano de Fundo (Background — BG):** Horizontes vastos e limpos — campos infinitos de trigo, colinas verdes com roda-gigante, desfiladeiro com névoa atmosférica azul-anil profunda ou nuvens volumétricas estilizadas. **Baixa poluição visual atrás da cabeça branca do personagem** (quase sempre contra céu azul, rocha laranja ou sombra escura).

---

## 2. Arquétipos de Ambiente 3D (`ENV-01` a `ENV-05`)

| ID | Ambiente | Elementos Chave | Iluminação & Atmosfera | Referência |
|---|---|---|---|---|
| `ENV-01` | **Estrada Rural Infinita** | Asfalto cinza médio com faixa dupla amarela, cerca de madeira simples, grama verde-limão saturada, campos dourados de trigo, árvore solitária detalhada. | Sol alto claro, sombras longas marcadas, céu azul pastel com nuvens fofas estilizadas. | Vídeo 1 (`00:00–00:42`) |
| `ENV-02` | **Parque de Diversões Vintage** | Gramado verde vibrante, estruturas metálicas de montanha-russa (enferrujada vs branca limpa), plataformas de madeira, tendas listradas, roda-gigante ao fundo, faixas de pano (`GRAND OPENING`). | Dia super saturado (azul royal + verde grama) contrastado com noite de **lua cheia gigante** e luzes de parque coloridas nos trilhos. | Vídeo 2 (`00:00–01:03`) |
| `ENV-03` | **Cânion Western & Ferrovia** | Paredões de arenito em faixas horizontais (vermelho-telha, laranja, ocre), abismo com **névoa azul-cobalto profunda**, pontes treliçadas de aço, estação vitoriana de tijolos e ferro, cascalho 3D detalhado. | Sol quente lateral destacando estratos da rocha; clímax em **pôr do sol épico dourado-magenta**. | Vídeo 3 (`00:00–01:05`) |
| `ENV-04` | **Noite Tempestuosa / Explicação Psicológica** | Chuva em partículas 3D, asfalto molhado com reflexo especular intenso das lanternas vermelhas, neblina espessa, interior escuro de carro (painel aceso, volante, limpadores de para-brisa). | Alto contraste escuro (`#101020`–`#202030`) para fazer o neon vermelho/laranja e os fachos de luz saltarem na tela. | Vídeo 1 (`00:43–00:59`) |
| `ENV-05` | **Cenário de Analogia Física (Cutaway)** | Estrada de montanha limpa com placa de sinalização amarela gigante (`U` / `5 mph`) e dois carros de cores contrastantes (turquesa calmo vs vermelho agressivo). | Luz diurna neutra e didática — zero distração para que a física seja entendida em 4 segundos. | Vídeo 2 (`00:41–00:46`) |

---

## 3. Paletas de Cores Extraídas por Clima (`PAL-01` a `PAL-06`)

Extraídas diretamente dos frames de referência (`summary.json` + amostragem por cena):

### `PAL-01` — Dia Solar Clássico (Parque & Estrada)
- **Céu Azul Vibrante:** `#2060C0` → `#3080E0` → `#5090E0`
- **Grama / Vegetação:** `#409030` (principal), `#609060` (sombra/distância), `#76C92E` (luz direta)
- **Asfalto / Sombra:** `#303040` / `#404050`
- **Acento de Alerta / Herói:** Vermelho `#E52B2B` (bonés, carrinhos, balão, placa), Amarelo faixa/placa `#F5C518`

### `PAL-02` — Western Cânion & Calor (Vídeo 3)
- **Arenito Estratos:** `#B04828` (terracota), `#F08030` (laranja vivo), `#D89048` (ocre claro)
- **Névoa do Abismo (Contraste Complementar Frio!):** `#1830A8` → `#2040C0` (azul-anil profundo contra rocha laranja — contraste complementar cinematográfico!)
- **Cascalho & Madeira:** `#806060`, `#A07060`, `#503030`

### `PAL-03` — Noite de Lua Cheia (Sabotagem & Construção Noturna)
- **Céu Índigo Noturno:** `#102060` → `#203070`
- **Lua & Rim Light:** `#E8F0FF` (branco azulado brilhante)
- **Luzes Práticas (Contraste Quente):** Amarelo/Laranja incandescente `#FFB830` + pisca-pisca multicolorido

### `PAL-04` — Tempestade / Noite Chuvosa (Explicação & Mistério)
- **Base Escura:** `#101020`, `#202030`, `#303040`
- **Reflexo Molhado / Lanterna:** Vermelho `#FF2838`, Branco-azulado farol `#D0D0E0`
- **Neon Hipnótico:** Vermelho-laranja emissivo `#FF4520` + branco quente `#FFF4D6` nas lâmpadas

### `PAL-05` — Shader de Visão Térmica (`VFX-04` — Expansão de Metal)
Rampa de gradiente emissivo aplicada diretamente na malha 3D dos trilhos para "tornar o calor invisível em cor":
1. Frio/Início: **Roxo-Violeta** `#6B2CF5`
2. Aquecendo: **Magenta / Pink** `#E028A0`
3. Quente: **Laranja Brilhante** `#FF7828`
4. Expansão Crítica: **Amarelo-Branco Incandescente** `#FFF266` → `#FFFFFF`

### `PAL-06` — Estado de Fúria / Explosão (`VFX-01` & `VFX-05`)
- **Olhos & Aura Rage:** Vermelho neon `#FF1E1E` + preto-vinho `#2A050A` + raio branco `#FFFFFF`
- **Explosão Cogumelo:** Núcleo branco `#FFF8D0` → bola de fogo `#FF8C1A` → fumaça escura marrom-cinza `#5A3828` → anel de condensação branco `#EAEFF5`

---

## 4. Catálogo de Props Narrativos & Easter Eggs Cômicos

Um diferencial gigantesco desses vídeos são **micro-detalhes cômicos e props legíveis dentro da cena 3D** que aumentam reassistidas (retenção):

- **Placas Diegéticas Legíveis (Text-in-World):** Em vez de usar textos flutuantes de PowerPoint, os títulos e dados vivem **dentro do mundo 3D**:
  - `DAYS SINCE LAST CRASH [7 → 0]` (flip mecânico — V1)
  - `DON'T HIT THIS TREE` (letreiro neon gigante em seta — V1)
  - `TREE TOWING / CASH ONLY` (placa no guincho — V1)
  - `YOUR SPEED: 15` (radar digital — V1)
  - `TARGET FIXATION` (placa verde de rodovia — V1 `00:43.5`, introduzindo o conceito científico sem poluir a tela!)
  - `GRAND OPENING TOMORROW` (faixa pintada à mão escorrendo — V2)
  - `EDWARDS LOOP` (quadro de engenharia — V2)
  - `FIRST LINE IN GETS IT ALL!` (faixa de estação — V3)
  - `The Red Mesa Herald: THE CLICKETY CLACK LINE!` (jornal — V3)
  - `CALENDAR 1880 / MAY → JULY` + termômetro + marcação `39 FT` no dormente (V3)
- **Easter Eggs Cômicos em Segundo Plano:**
  - Corredor a pé ultrapassando a viatura a 15 mph (`V1 00:24.5`)
  - Tartaruga verde de brinquedo no painel do Xerife (`V1 00:26.0`)
  - Mosca 3D saindo da carteira vazia com foto de família dentro (`V2 00:06.5`)
  - Fã acampado em saco de dormir com plaquinha `FIRST!` na fila (`V2 00:32.0`)
  - Vovó dirigindo o carro lento na curva de 5 mph (`V2 00:43.5`)
  - Arbusto seco (*tumbleweed*) rolando na estação abandonada (`V3 00:35.5`)

---

## 5. Catálogo de VFX & Shaders (`VFX-01` a `VFX-08`)

| ID | Efeito Visual | Função Narrativa | Como Replicar |
|---|---|---|---|
| `VFX-01` | **Explosão Cogumelo + Anel de Choque** | Payoff cômico exagerado (final de V2 e V3) | Simulação volumétrica (EmberGen/Blender Mantaflow) de bola de fogo + nuvem cogumelo + torus branco expandindo com *ease-out*. |
| `VFX-02` | **Trilha Luminosa de Geometria (Energy Path)** | Mostrar curvas de física no trilho (V2 `00:17`, `00:50`, `00:55`) | Shader emissivo dourado/laranja animado ao longo das UVs do trilho com *bloom* alto. |
| `VFX-03` | **Facho de Farol Volumétrico (Metáfora Visual)** | Ilustrar *"sticks out like a lighthouse"* (V1 `00:47`) | Cones de luz volumétrica girando 360° a partir da copa da árvore na neblina. |
| `VFX-04` | **Shader de Visão Térmica (Heatmap)** | Mostrar calor expandindo metal invisível (V3 `00:38`, `00:50`, `00:56`) | Gradiente emissivo animado (roxo→magenta→laranja→amarelo) percorrendo o objeto + distorção/vapor de calor subindo. |
| `VFX-05` | **Aura de Fúria Anime + Smear Frame** | Escalar raiva para comédia épica (V1 `00:29.5–00:32`) | Olhos emissivos vermelhos, splines elétricas piscando em 2s (15fps), detritos com gravidade invertida, arco branco *smear* de 2 frames no corte + anel abrindo nuvens com *god-rays*. |
| `VFX-06` | **Partículas de Dinheiro / Poeira / Faíscas** | Feedback tátil de impacto e recompensa | Cédulas 3D caindo com *turbulence*, poeira bege em colisões, faíscas laranja em marteladas e rebites estourando. |
| `VFX-07` | **Mudança Dinâmica de Hora do Dia** | Comprimir passagem de tempo ou destacar neon (V1 `00:14–00:15.5`) | Interpolação contínua do *Sky Texture / Sun Elevation* + intensidade de luz ambiente em `~1.5s` dentro do mesmo plano. |
| `VFX-08` | **Pop Instantâneo de Reparo / Transformação** | Piada visual rápida (V1 `00:36.8`, V1 `00:00.5`) | Troca de malha amassada → nova em 1 frame acompanhada de leve *squash-and-stretch* (`1.0 → 1.08 → 1.0`) e flash branco/poeira. |
