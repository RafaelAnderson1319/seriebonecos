# Módulo 06 — Gráficos de Movimento & Curvas de Animação (Motion Graphs)

> **Status do Link Externo (`https://claude.ai/artifact/H2ECMZMyxy2qruahwcCGYR` — "Editor de Curvas"):**
> O artefato do Claude exige login na conta (`"Faça login para ver os dados deste artefato"`) e está dentro de um iframe cross-origin isolado (`claudeusercontent.com`), portanto o agente não pôde ler os dados internos diretamente sem violar controles de acesso.
> **Ação imediata:** (1) Mapeamos abaixo todas as **12 curvas de movimento reais (`CRV-01` a `CRV-12`)** extraídas matematicamente das sequências de 10fps dos 3 vídeos; (2) Deixamos a **Seção 3 pronta para plugar imediatamente** os presets/JSON/capturas do seu **Editor de Curvas** assim que você fizer login, colar o código ou enviar prints das curvas!

---

## 1. Catálogo de Curvas de Movimento Medidas nos Vídeos (`CRV-01` a `CRV-12`)

Cada curva abaixo indica **o gráfico de Valor (Posição/Escala) vs Tempo**, **o gráfico de Velocidade (Speed Graph — estilo After Effects / Blender)**, a fórmula `cubic-bezier` ou física equivalente e exatamente onde aplicar na animação:

### `CRV-01` — Linear Constante (Tracking & Esteira)
- **CSS / Bezier:** `cubic-bezier(0.00, 0.00, 1.00, 1.00)` (Linear)
- **Gráfico de Velocidade:** Linha horizontal reta (velocidade constante, sem aceleração).
- **Uso:** Câmera paralela acompanhando carro a 15 mph (`V1 0:24.5`), deslocamento constante de trem em velocidade de cruzeiro (`V3 0:26`), rotação hipnótica do volante em POV (`V1 0:55–0:57`).

### `CRV-02` — Cinematic S-Curve (Ease-In-Out Suave)
- **CSS / Bezier:** `cubic-bezier(0.42, 0.00, 0.58, 1.00)` ou mais dramática `cubic-bezier(0.65, 0.00, 0.35, 1.00)`
- **Gráfico de Velocidade:** Sino simétrico suave (começa devagar → pico no meio → desacelera suavemente).
- **Uso:** `CAM-01` (Dolly-in narrativo no rosto), `CAM-04` (Crane-up da estrada infinita), `CAM-09` (Órbita 180° ao redor dos personagens), `TRN-01` (Cross-dissolve em movimento).

### `CRV-03` — Whip / Snap Out (Expo Out — Saída Explosiva + Freio Suave)
- **CSS / Bezier:** `cubic-bezier(0.12, 0.90, 0.22, 1.00)` (ou `Expo.easeOut`)
- **Gráfico de Velocidade:** Pico altíssimo nos primeiros `10–15%` do tempo, seguido de longa cauda desacelerando suavemente até `0`.
- **Uso:** `CAM-02` (Pull-back revelando árvore gigante em `V1 0:00.8` e loop torto em `V2 0:01.0`), abertura de máscara do olho (`V1 0:43.4–0:43.6`), braços disparando para cima no susto (`V3 0:53.9`).

### `CRV-04` — Exponential Dive / Suction (Expo In — Aceleração Crescente)
- **CSS / Bezier:** `cubic-bezier(0.70, 0.00, 0.95, 0.35)` (ou `Expo.easeIn`)
- **Gráfico de Velocidade:** Começa quase parado e acelera violentamente até o corte/impacto final.
- **Uso:** `TRN-03` **Zoom na Pupila do Xerife (`V1 0:42.6–0:43.3`)** — medido em `v1_pupil_transition.jpg`: crescimento lento de `0.0s–0.4s` e salto exponencial de `0.5s–0.8s`! Também usado na queda do carrinho no loop (`V2 0:39–0:41`).

### `CRV-05` — Cartoon Overshoot / Back-Out (Pop com Rebote!)
- **CSS / Bezier:** `cubic-bezier(0.34, 1.56, 0.64, 1.00)` (Overshoot de `+8%` a `+14%` antes de assentar em `100%`)
- **Gráfico de Posição:** Sobe rápido, **ultrapassa o valor alvo** (ex.: escala `0 → 1.12 → 1.0`) e retorna suavemente.
- **Uso:** **Curva mais importante para props e personagens 2.5D!** Usada em: árvore caindo/popping (`V1 0:00.5`), reparo instantâneo da viatura (`V1 0:36.8`), montagem da seta neon (`V1 0:13–0:14`), virada de cabeça 180° (`V2 1:02.5`), pulo de empolgação (`V3 0:54.8`).

### `CRV-06` — Slow-Mo Apex Dip (Curva em "U" de Velocidade / Time-Remap)
- **Fórmula:** `v(t)` alta nas pontas, cai para `0.25x–0.35x` no centro (`t = 0.4–0.7`), e reacelera no final.
- **Uso:** `CAM-10` — Carrinho da montanha-russa "rastejando" de cabeça para baixo no topo do loop clotoide (`V2 0:56–0:58`), onde o tempo estica para dar tempo de ler a mudança de 3 expressões do Inventor!

### `CRV-07` — Anticipation + Whip Strike (Back-In → Linear Impact)
- **CSS / Bezier (Fase 1 - Recuo):** `cubic-bezier(0.60, -0.45, 0.75, 0.00)` (`~200ms`) → **(Fase 2 - Golpe):** `cubic-bezier(0.20, 0.95, 0.40, 1.00)` (`~60–100ms`, 2–3 frames!)
- **Gráfico de Posição:** Move-se **no sentido contrário** primeiro (recuo do braço/marreta/machado), depois dispara em linha quase vertical até o ponto de impacto com *smear frame*.
- **Uso:** Marretadas no trilho (`V2 0:00`, `V2 0:16`), golpe de machado anime (`V1 0:31.5`), puxar marreta do toco (`V2 0:15.5`).

### `CRV-08` — Step / Constant Hold (Troca Instantânea em 1 Frame)
- **Interpolação:** `Constant / Step` (degrau quadrado no gráfico — zero interpolação intermediária).
- **Uso:**
  - Trocas súbitas de boca em choque (`^‿^ → O`) e lip-sync silábico (`V3 0:18`, `V3 0:46.5`)
  - Piscadas rápidas (`1 frame` fechando → `1–2 frames` fechado → `1 frame` aberto = `100–133ms`)
  - Flip de textura rosto ↔ nuca
  - Relâmpagos e *smear frames* de impacto (`1–2 frames`)

### `CRV-09` — Damped Oscillation / Spring Shake (Vibração Amortecida)
- **Fórmula:** `y(t) = A * e^(-k*t) * sin(ω*t)` (onde `k ≈ 6–10`, `ω ≈ 35–55 rad/s`, duração `180–400ms`)
- **Gráfico:** Ondas alternadas positivas/negativas cuja amplitude diminui exponencialmente até zero.
- **Uso:** `CAM-08` (*Camera Shake* nas colisões de carro, explosões e batidas no loop), tremor da placa `DAYS SINCE LAST CRASH` ao girar para `0`, vibração dos trilhos sob calor (*groaning rails* em `V3 0:50`).

### `CRV-10` — Ballistic Gravity Arc (Parábola Física + Bounce)
- **Fórmula:** `x(t) = v_x * t`, `y(t) = v_y * t - 0.5 * g * t²` (rotação constante `θ(t) = ω * t`)
- **Gráfico:** Parábola limpa de subida e queda com desaceleração natural no ápice (`vy = 0`).
- **Uso:** **Cartola do Rival voando no susto (`V3 0:53.8–0:54.3`)**, moeda caindo no trilho (`V3 0:41.0`), pneu rolando/quicando (`V1 0:03.5`), carro capotando no barranco (`V2 0:45.0`), graveto partido caindo (`V2 0:27.8`).

### `CRV-11` — Elastic Eyelid Slide (Linear-Out com Micro-Ease)
- **CSS / Bezier:** `cubic-bezier(0.25, 0.10, 0.25, 1.00)` em `100–200ms` (`3–6 frames`)
- **Uso:** Deslizamento da máscara da pálpebra superior durante degradação emocional (`V2 0:06.0 → 0:06.4` na carteira vazia) ou transe hipnótico (`V1 0:53.5 → 0:54.1`).

### `CRV-12` — Secondary Follow-Through Delay (Atraso de 2–4 Frames)
- **Regra:** Acessórios 3D (chapéus, óculos, gravatas, abas, caixas) e a cabeça seguem a curva do tronco com **offset temporal de `+2 a +4 frames` (`66–133ms`)** e leve overshoot extra (`CRV-05`).
- **Uso:** Impede aparência "robótica/colada" e cria o charme clássico de cartoon 3D.

---

## 2. Mapa Rápido: Qual Curva Usar em Cada Software

| ID | Blender Graph Editor | After Effects (Speed Influence) | CSS / Web / Remotion |
|---|---|---|---|
| `CRV-01` | Linear (`T → Linear`) | Linear keyframes | `linear` |
| `CRV-02` | Bezier Auto Clamped | Easy Ease `65% / 65%` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `CRV-03` | Bezier (handle esquerdo longo) | Outgoing `15%` / Incoming `85%` | `cubic-bezier(0.12, 0.90, 0.22, 1.00)` |
| `CRV-04` | Exponential Ease-In | Outgoing `85%` / Incoming `15%` | `cubic-bezier(0.70, 0, 0.95, 0.35)` |
| `CRV-05` | Back Ease-Out (`Overshoot 1.5–1.7`) | Overshoot expression / Graph peak > 100% | `cubic-bezier(0.34, 1.56, 0.64, 1.00)` |
| `CRV-07` | Back Ease-In → Sharp Out | Two-key anticipation + 3-frame strike | 2-keyframe sequence |
| `CRV-08` | Constant (`T → Constant`) | Toggle Hold Keyframe | `steps(1, end)` |
| `CRV-09` | Elastic / Built-in Noise + Envelope | `wiggle()` / damped sine expression | `A * exp(-k*t) * sin(w*t)` |

---

## 3. Área de Importação — Presets do "Editor de Curvas" (Claude Artifact)

> Assim que você enviar prints, exportar o JSON/código ou liberar o acesso autenticado ao artefato `https://claude.ai/artifact/H2ECMZMyxy2qruahwcCGYR`, adicionaremos aqui os nomes exatos, pontos de controle `(x1, y1, x2, y2)` e mapeamentos de cada curva do seu **Editor de Curvas** diretamente sincronizados com `library.json`.

```json
{
  "source_artifact": "https://claude.ai/artifact/H2ECMZMyxy2qruahwcCGYR",
  "artifact_title": "Editor de Curvas",
  "import_status": "PENDING_USER_AUTH_OR_EXPORT",
  "custom_presets": []
}
```
