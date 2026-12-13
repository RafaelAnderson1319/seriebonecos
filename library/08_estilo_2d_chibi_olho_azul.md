# Módulo 08 — Análise Completa: Estilo 2D Chibi-Redondo ("Olho Azul" / "Nesta Cidade...")

- **Vídeos de Referência Analisados:**
  1. `ssstik.io_1797103458083.mp4` (*"Falar Pelas Costas = R$ 1"*) — `1080×1920` (`9:16`), `30 fps`, `75.82s`, AAC `44.1kHz` stereo | Mean **`-22.9 dB`** | Peak **`-5.4 dB`**
  2. `ssstik.io_1797103317137.mp4` (*"O Muro Gigante — Lado Rico vs Lado Pobre"*) — `576×1024` (`9:16`), `30 fps`, `112.70s`, AAC `44.1kHz` stereo | Mean **`-17.1 dB`** | Peak **`-0.8 dB`**
- **ID do Estilo no Motor (`blocky_engine.html`):** **`chibi_round`** (`CHAR-CHIBI-2D`)
- **Arquétipo Visual:** **2D Storybook Vector Puppet** (cabeça circular larga com orelhas, olhos azuis grandes 4-camadas com brilho especular duplo, narizinho sutil, braços tubulares flexíveis *rubber-hose*, pernas finas separadas com sapatos em meia-lua, contorno azul-grafite `#2C3144`, cenários pastéis com vinheta cinematográfica e desfoque de profundidade DOF no fundo).
- **Diferencial:** Carisma visual altíssimo (estilo livro ilustrado moderno), perfeito para **fábulas urbanas surreais**, **crônicas em 1ª pessoa** e **histórias com plot twist emocional ou humor ácido** — 100% reproduzível nativamente em HTML5 Canvas via opção `charStyle: 'chibi_round'`.

---

## 1. Anatomia dos Bonecos (`CHAR-CHIBI-2D`)

| Componente | Geometria & Proporção | Detalhes de Construção |
|---|---|---|
| **Cabeça** | **Círculo/oval horizontal largo** (`W : H ≈ 1.15 : 1.0`, cabeça grande ~`1.15×` largura do tronco), sem pescoço, encostada direto nos ombros. | Possui **duas orelhas semicirculares** nas laterais (`ears`) preenchidas com a cor da pele e traço interno suave. |
| **Olhos (Assinatura!)** | **4 camadas concêntricas de alto brilho:**<br>1. Esclera branca grande redonda (`r ≈ 24%` da altura da cabeça)<br>2. **Íris azul-royal vibrante** (`#2B6CB0` / `#3B82F6`) com anel externo `#1E40AF`<br>3. Pupila preta central (`#111827`)<br>4. **2 pontos especulares brancos** (1 grande sup-esq + 1 pequeno inf-dir) | Suporta **rastreamento ocular** (`lookX`, `lookY`) movendo íris+pupila em conjunto para olhar objetos ou outros personagens. |
| **Nariz & Bochechas** | Narizinho fino em pequena curva `u` centralizada entre a base dos olhos. | **Bochechas coral-rosadas ovais** (`rgba(239, 108, 108, 0.45)`) logo abaixo das extremidades externas dos olhos. |
| **Sobrancelhas** | Arcos grossos e arredondados **na cor do cabelo** (marrom, cinza ou preto), flutuando acima dos olhos. | Mudam de ângulo drasticamente para marcar emoção (surpresa, tristeza, fúria, preocupação). |
| **Cabelos & Acessórios** | Silhuetas orgânicas: topete espetado de 2–3 pontas assimétricas (`spiky`), coque alto com risca central (`bun`), cachos redondos estilo afro (`afro`), mechas laterais brancas + careca suave (`white_sides`), rabo de cavalo lateral (`ponytail`), coroa dourada (`crown`), chapéu de palha (`straw_hat`), boné/quepe. | Sempre contornados pelo mesmo traço `#2C3144`. |
| **Tronco & Roupas** | Bloco com ombros bem arredondados (`roundRect` superior mais curvo que a base), com **bolso frontal central arredondado** (`pocket`) como marca registrada da roupa casual. | Suporta variações icônicas: **macacão jeans com 2 botões amarelos** (`overalls`), avental branco (`apron`), saia trapézio (`skirt`), paletó/gravata, vestido/coroa. |
| **Braços (*Rubber-Hose*)** | **Braços tubulares flexíveis curvos** presos nos ombros, que dobram organicamente em arco `U` quando levantados (`hands_up`) ou curvados para segurar props. | Terminam em **mãozinhas circulares simples** (sem dedos desenhados) cor da pele com linha separando o punho. |
| **Pernas & Sapatos** | **Duas pernas retas mais finas separadas por um vão claro no meio** (`gap` visível entre elas). | Terminam em **sapatos arredondados em meia-lua (*dome shoes*)** sobre uma sombra elíptica suave no chão (`rgba(0,0,0,0.22)`). |

---

## 2. Traçado, Sombreamento & Expressões (`EXP-CHIBI-01` a `10`)

- **Cor do Traço (Lineart):** Grafite azul-marinho escuro **`#2C3144`** (nunca preto puro `#000000` — deixa a ilustração quente e profissional).
- **Espessura:** `~5.5px–6.5px` em `1080×1920`, `lineJoin: round`, `lineCap: round`.
- **Sombreamento Interno:** Sutil (faixa estreita `rgba(0,0,0,0.09)` nas bordas internas e base do tronco/calças), mantendo aparência limpa de ilustração vetorial.

| ID | Código no Motor | Descrição Visual |
|---|---|---|
| `EXP-CHIBI-01` | `happy` | Olhos azuis brilhantes abertos + boca em `D` com **dentes superiores brancos, fundo bordô `#6B1D2A` e língua rosa `#E56B7F`**. |
| `EXP-CHIBI-02` | `happy_blink` | Olhos em arcos felizes `^ ^` + sorriso largo aberto (usado em piscadas alegres e comemorações). |
| `EXP-CHIBI-03` | `shock` | Olhos bem abertos + sobrancelhas arqueadas pra cima + boca oval vertical `O` bordô escuro (viradas e sustos). |
| `EXP-CHIBI-04` | `sad` | Sobrancelhas caídas `/ \` + olhar baixo + boca em arco invertido `∩`. |
| `EXP-CHIBI-05` | `worried` | Olhos desviados para o lado (`lookX`) + boca ondulada sutil `~` (tensão/desconfiança). |
| `EXP-CHIBI-06` | `angry` | Sobrancelhas em `V` (`\ /`) + pálpebra superior cortando o olho + boca franzida. |
| `EXP-CHIBI-07` | `smug` | Pálpebra semi-cerrada confiante + sorriso lateral. |
| `EXP-CHIBI-08` | `sweat` | Sobrancelhas tensas + boca ondulada `~~~` + gotas azuis de suor ao redor da cabeça. |
| `EXP-CHIBI-09` | `stars` | Estrelas douradas brilhando no lugar das pupilas + sorriso aberto. |
| `EXP-CHIBI-10` | `neutral` | Olhos azuis atentos + boquinha pequena curva suave (narração neutra/observação). |

---

## 3. Cenários, Profundidade (DOF) & Iluminação (`SCENE-CHIBI-2D`)

- **Paleta Pastel-Quente:** Azul-celeste `#B6DCEB`, creme `#EFE1C6`, verde-menta `#CBE3C6`, rosa pastel `#F393BD`, tijolo envelhecido `#A88996`, dourado pôr-do-sol `#F5A641`, asfalto lavanda-cinza `#7E7A91`.
- **Desfoque de Profundidade (`bgBlur`):** Em planos fechados/médios, o cenário de fundo recebe *Gaussian blur* (`6px–10px`), isolando o boneco nítido em primeiro plano e limpando o foco ao fazer *zoom-out*!
- **Vinheta Cinematográfica:** Gradiente radial suave nas bordas (`rgba(20,16,32,0.22)`) presente em praticamente todas as cenas.
- **Elementos Diegéticos:** Placas/cartazes gigantes com texto limpo, pedidos em papel voando, desenhos neon brilhando no escuro, escadas douradas nas nuvens, *sunburst* dourado com moedas girando.

---

## 4. Movimentações, Câmera & Transições (`ANIM-CHIBI-2D`)

1. **Zoom-Out de Abertura com Foco Dinâmico:** Começa em close no protagonista (`scale ~1.5–1.7`, fundo desfocado) e abre em `S-curve` suave (`0.5s–1.0s`) revelando o ambiente e a multidão ao redor.
2. **Pan Vertical Acelerado + Palavra Gigante Diegética + Flash Branco:** Movimento vertical subindo cenários altos (prédios, muros, escadas) com palavra-chave amarela (`GIGANTE`) estourando no centro e corte em *whiteout fade* (`0.25s`).
3. **Whip-Pan com Motion Blur:** Transições rápidas horizontais entre cenas (`0.15s–0.20s`).
4. **Animação Corporal Contínua:** Micro-respiração (*idle bob* suave), piscadas naturais a cada `~2.5s`, braços curvos subindo em `U` na comemoração, alternância expressiva de boca por **estado emocional** (sem lip-sync frenético picotado).

---

## 5. Narração, Fórmula de Roteiro & Legendas (`VO-CHIBI-PTBR` + `SUB-CHIBI`)

- **Fórmula Narrativa Assinatura — Fábula Urbana Surreal em 1ª Pessoa (`STORY-FABLE-1P`):**
  1. **Regra do Mundo (`00:00–00:04`):** Abertura imediata com **`"Nesta cidade..."`** / **`"Nessa cidade..."`** apresentando uma premissa surreal simples.
  2. **Tríade de Exemplos (`00:04–00:15`):** 3 exemplos rápidos provando como a regra afeta pessoas comuns.
  3. **Escalada do Extremo (`00:15–00:48`):** Um personagem leva a regra ao limite (cômico ou dramático) e o protagonista tenta fazer igual/descobrir o segredo.
  4. **Virada Seca / Plot Twist (`00:48–fim`):** Pausa dramática (`0.5s–0.9s`), a trilha desacelera/muda e a revelação fecha com humor ácido ou arrepiante.
- **Perfil Vocal (`VO-CHIBI-PTBR`):**
  - Narrador masculino PT-BR natural, caloroso, tom de contador de histórias próximo e calmo (`pt-BR-AntonioNeural`, `pitch: -2Hz`, `rate: 1.05–1.12`, `155–175 WPM`).
  - Variações sutis de entonação na 1ª pessoa (curiosidade, determinação, tensão, ironia seca), com pausas curtas (`0.25s–0.38s`) antes de cada virada.
- **Trilha & SFX:**
  - *Music-box / marimba / pizzicato* leve (tom cômico, `-22 dB`) ou piano/cordas misteriosas (tom fábula dramática, `-17 dB`), somados a Foley limpo (moedas, passos, papel, vento).
- **Legendas (`SUB-CHIBI`):**
  - Posição centro-inferior (`Y ≈ 74%–76%`), **2 a 4 palavras por bloco**, sans-serif arredondada ExtraBold.
  - **Palavra ativa (karaokê):** **Amarelo-ouro `#FDE047`** consistente!
  - **Palavras inativas:** **Branco `#FFFFFF`** com contorno grafite-marinho grosso (`#1E2030`, `~16px` @ `1080p`).

---

## 6. Como Ativar Este Estilo na Geração de Vídeos

No motor [`render/blocky_engine.html`](../render/blocky_engine.html), basta definir **`charStyle: 'chibi_round'`** em qualquer nível:
- **No projeto inteiro:** `{ id: '...', charStyle: 'chibi_round', scenes: [...] }` (ativa automaticamente os bonecos `CHAR-CHIBI-2D`, vinheta suave e legendas amarelas `SUB-CHIBI`!)
- **Por cena:** `visual: { charStyle: 'chibi_round', bgBlur: 6, ... }`
- **Por personagem:** `{ style: 'chibi_round', hair: 'spiky', outfit: 'overalls', expr: 'happy', lookX: 0.4 }`
