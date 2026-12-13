# Módulo 04 — Movimentos Corporais, Coreografia de Câmera 3D & Transições

Este módulo cataloga toda a cinemática dos personagens, o trabalho de câmera 3D e o vocabulário de transições que tornam esses vídeos tão fluidos e hipnóticos.

---

## 1. Biblioteca de Atuação & Movimentos Corporais (`ACT-01` a `ACT-16`)

A animação corporal combina **rigging elástico simples (pernas/braços palito)** com **princípios clássicos da animação** (antecipação, arco, *squash & stretch*, ação secundária):

| ID | Ação Corporal | Mecânica de Movimento | Exemplo |
|---|---|---|---|
| `ACT-01` | **Idle Bounce / Respiração** | Leve oscilação vertical do tronco (`±2%` altura) e leve balanço dos braços; nunca fica estático como estátua. | Todos os vídeos |
| `ACT-02` | **Caminhada Stickman Bounce** | Pernas alternam em arcos largos com inclinação frontal do tronco (`8°–15°`) e salto suave a cada passo (`~4–6 passos/s`). | V1 `00:19.0`, V3 `00:34.0` |
| `ACT-03` | **Arremesso / Impacto Cômico** | Corpo gira no ar (`45°–120°`), pernas e braços palito abertos em estrela/flailing, quica na grama com poeira. | V1 `00:01.0` |
| `ACT-04` | **Sentado / Relaxando na Cadeira** | Tronco recostado, pernas esticadas/cruzadas; quando cai para trás (`V1 00:35.0`), cadeira e personagem tombam juntos como bloco rígido cômico! | V1 `00:19.5`, V2 `00:22.5`, V3 `00:53.5` |
| `ACT-05` | **Ação Repetitiva de Ferramenta** | Ciclo rítmico com antecipação clara: levantar marreta/machado acima da cabeça (`200ms`) → golpe rápido (`60–100ms`) → impacto com faíscas + leve recuo (`150ms`). | V2 `00:00.0`, V2 `00:16.0`, V3 `00:00.0` |
| `ACT-06` | **Shrug (Dar de Ombros — 4ª Parede)** | Personagem gira de frente para a câmera, pisca (`100ms`), levanta ambos os braços dobrados com palmas para fora + leve inclinação da cabeça (`10°`). | V2 `00:20.5` |
| `ACT-07` | **Gesto de Negação com Cabeça** | Cabeça gira esquerda ↔ direita (`±18°`) em 2 ciclos rápidos (`~250ms` cada) mantendo tronco imóvel e expressão `EXP-03`. | V3 `00:20.0` |
| `ACT-08` | **Furtividade (*Sneak Walk*)** | Passos exageradamente alongados na ponta dos pés, tronco curvado para frente (`25°`), braços erguidos em equilíbrio. | V2 `00:22.5` |
| `ACT-09` | **Susto Explosivo + Chapéu Voando** | Reação em `100ms`: tronco dá pequeno salto, braços disparam para cima em `"V"`, e o **chapéu 3D salta em arco parabólico girando 360°** (ação secundária atrasada em 2 frames!). | V3 `00:53.8–00:54.2` |
| `ACT-10` | **Girar Manivela / Acionar Alavanca** | Braços fazem órbita circular sincronizada à rotação da roda 3D + tronco balança em contratempo. | V2 `00:23.0` |
| `ACT-11` | **Quebrar Objeto em Mãos (Vilão)** | Segura graveto horizontal com as duas mãos → dobra bruscamente no centro com *snap* de 2 frames → duas metades caem com gravidade. | V2 `00:27.0–00:27.8` |
| `ACT-12` | **Abrir Objeto para Câmera (Show & Tell)** | Câmera dá *dolly-in* enquanto mãos trazem carteira/jornal para o centro do peito e abrem lentamente revelando a piada interna. | V2 `00:05.0–00:06.5`, V3 `00:31.5–00:33.5` |
| `ACT-13` | **Invocação Telecinética + Corte Anime** | Braço estendido chama objeto voando em curva Bézier até a mão (`500ms`) → salto + *wind-up* (`200ms`) → arco de corte de `2 frames` com *smear*. | V1 `00:30.5–00:31.8` |
| `ACT-14` | **Direção em POV (Mãos no Volante)** | Dois braços palito pretos curvados nas bordas do quadro segurando o volante 3D; rotação lenta e hipnótica (`~15°/s`) sincronizada à narração. | V1 `00:44.0`, V1 `00:55.0–00:57.5` |
| `ACT-15` | **Cabeça Virando 180° (Punchline Reveal)** | Personagem filmado de costas assistindo o caos ao fundo; na última palavra do roteiro, cabeça faz *snap* de 180° para a câmera revelando sorriso irônico (`EXP-08`). | V2 `01:01.5–01:02.5` |
| `ACT-16` | **Esquiva Dramática** | Salto lateral brusco com tronco inclinado `30°` e cara espremida (`>_<`) enquanto veículo rasga o primeiro plano. | V3 `00:03.0` |

---

## 2. Coreografia de Câmera 3D (`CAM-01` a `CAM-10`)

**Descoberta Fundamental da Análise:** Ao contrário de vídeos editados com cortes a cada 1.5s, **este estilo usa câmera 3D contínua com movimento quase constante** (no Vídeo 2 e Vídeo 3, houve apenas 1 corte brusco detectado por *hard threshold* acima de 0.28 — quase tudo flui via **movimentos longos de câmera + cross-dissolves suaves**!).

| ID | Movimento de Câmera | Função Narrativa | Curva Típica |
|---|---|---|---|
| `CAM-01` | **Dolly-In Narrativo** | Aproximação suave do cenário aberto para o rosto do personagem quando surge uma emoção ou revelação (ex.: carteira vazia, rosto do rival, paquímetro no trilho). | `CRV-02` (Ease-In-Out suave) |
| `CAM-02` | **Pull-Back Reveal (Zoom-Out Rápido)** | Começa fechado na ação (semente, marretada) e recua rápido revelando a escala absurda (árvore gigante, loop torto inteiro). | `CRV-03` (Fast Out / Snap Decel) |
| `CAM-03` | **Tracking Lateral Paralelo** | Câmera desliza lateralmente acompanhando carro a 15 mph ou trem cruzando o cânion, maximizando paralaxe entre FG e BG. | `CRV-01` (Linear / constante) |
| `CAM-04` | **Crane-Up + Mergulho (Escala Épica)** | Sobe a dezenas de metros para revelar a estrada infinita ou a extensão da ponte e depois mergulha de volta ao ponto focal. | `CRV-02` (S-Curve cinematográfica) |
| `CAM-05` | **Chase Cam Traseira (Perseguição)** | Câmera baixa logo atrás do para-choque da viatura ou do carrinho da montanha-russa gerando adrenalina. | `CRV-01` + leve *handheld noise* |
| `CAM-06` | **POV Primeira Pessoa (Imersão)** | Dentro do carro atrás do volante (`V1`) ou na frente do carrinho descendo a colina (`V2`), colocando o espectador na pele da vítima. | `CRV-04` (Aceleração física) |
| `CAM-07` | **Macro Ground-Level (Baixo Nível)** | Câmera rente ao trilho/asfalto vendo o paquímetro, a moeda, o papel e o shader de calor em escala gigante. | `CRV-02` + foco raso |
| `CAM-08` | **Impact Camera Shake** | Tremor rápido decrescente (`150–350ms`, amplitude `8–20px` @ 1080p) em cada batida de carro, martelada, explosão ou trem *clickety-clack*. | `CRV-09` (Damped Shake) |
| `CAM-09` | **Órbita 180° ao Redor do Personagem** | Câmera gira suavemente ao redor da cena para reposicionar o antagonista/protagonista no mesmo plano contínuo (ex.: Chefe gritando com Engenheiro em `V3 00:18–00:20`). | `CRV-02` |
| `CAM-10` | **Slow-Motion Dramático no Ápice** | Desaceleração temporal (`~0.35x`) no ponto mais alto do loop (`V2 00:56–00:58`) para o público saborear a expressão de alívio. | `CRV-06` (Time-Remap Dip) |

---

## 3. Catálogo de Transições Assinatura (`TRN-01` a `TRN-09`)

| ID | Nome da Transição | Duração | Como Funciona | Onde Aparece |
|---|---|---|---|---|
| `TRN-01` | **Short Cross-Dissolve (Assinatura Principal!)** | `0.25s – 0.35s` (`7–10 frames`) | Fusão suave entre dois planos 3D que já estão em movimento de câmera. Evita fadiga de cortes secos e mantém fluxo de documentário animado. | Usada 6–10× por vídeo (V1, V2, V3) |
| `TRN-02` | **Hard Cut on Impact / Punchline** | `0 frames` | Corte seco reservado exclusivamente para **choque, piada imediata ou troca de ponto de vista** (ex.: POV ↔ rosto do motorista; oficina ↔ estrada). | V1 `00:09.2`, `00:24.3`, `00:51.3`; V2 `00:15.8`; V3 `00:47.8` |
| `TRN-03` | **Pupil-Portal Iris Zoom (Clímax Técnico!)** | `1.0s` (`30 frames`: `700ms` zoom-in + `200ms` expansão de máscara + `100ms` assento) | Câmera dá zoom exponencial na pupila preta do personagem → a pupila vira uma máscara oval contendo a próxima cena (chuva/POV) que expande até preencher 100% da tela! | V1 `00:42.6 – 00:43.6` |
| `TRN-04` | **Hyper-Speed FPV Fly-Through** | `2.5s` | Câmera sobrevoa o paredão do cânion e dispara em velocidade extrema pelo deserto até pousar dentro da estação/próximo cenário sem corte algum! | V3 `00:08.5 – 00:11.0` |
| `TRN-05` | **Wiper-Wipe (Limpador de Para-brisa)** | `0.25s` (`7–8 frames`) | Objeto em primeiro plano (braço do limpador de para-brisa) varre a tela revelando a troca invisível de objeto no fundo (Árvore → Toco). | V1 `00:57.8 – 00:58.1` |
| `TRN-06` | **Cutaway Analogy Dissolve** | `0.40s` | No auge do cliffhanger, a cena congela/desacelera e dissolve para uma metáfora didática limpa (ex.: loop → carro na curva fechada) e depois dissolve de volta ao mesmo ponto. | V2 `00:41.0` e `00:46.0` |
| `TRN-07` | **Vehicle Whip / Occlusion Pass** | `0.20s` | Um trem ou carro cruza muito perto da lente preenchendo o quadro com *motion blur* e servindo de "cortina natural" para a cena seguinte. | V3 `00:03.0 – 00:03.4` |
| `TRN-08` | **In-Shot Lighting / Time-Lapse Shift** | `1.5s` | O cenário não muda de câmera — apenas a hora do dia (Dia → Noite) ou o calendário (`MAY → JULY`) muda dentro do mesmo enquadramento. | V1 `00:14.0–00:15.5`, V3 `00:36.0–00:42.5` |
| `TRN-09` | **Loop / Callback Ending** | `Final 1.5s` | O plano final repete o tema visual do segundo `0:00` (bater de novo no toco / explosão distante + smirk / explosão + rosto chocado), incentivando o replay automático no Shorts/Reels. | V1 `00:58.5`, V2 `01:02.5`, V3 `01:04.5` |
