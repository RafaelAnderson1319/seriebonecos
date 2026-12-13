# Módulo 02 — Personagens, Traços, Anatomia & Expressões Faciais

Este módulo documenta toda a engenharia visual dos personagens observados nos 3 vídeos de referência — o coração do estilo **Stickman-Cápsula 2.5D em Mundo 3D**.

---

## 1. Anatomia & Proporções do Personagem (`CHAR-BASE`)

Todos os personagens compartilham um **rig unificado de proporções cartunescas**, garantindo leitura imediata mesmo quando pequenos no quadro vertical `9:16`:

| Parte do Corpo | Proporção / Geometria | Acabamento & Material |
|---|---|---|
| **Cabeça** | Esfera levemente achatada ou elipse 2.5D (`Largura : Altura ≈ 1.05 : 1.0`). Ocupa **~34%–38%** da altura total do personagem. | Preenchimento branco/off-white (`#F7F8FA` / `#FFFFFF`) com cel-shading suave na base/lateral (`#D8DADF`) + **contorno preto-carvão grosso (`#1A1A1E`)**. |
| **Tronco (Cápsula/Feijão)** | Cilindro/cápsula arredondada com leve barriguinha (`Largura ≈ 0.65–0.75 × Cabeça`, `Altura ≈ 1.05–1.25 × Cabeça`). Sem pescoço visível (cabeça pousa direto nos ombros). | Textura pintada à mão/cel-shaded de roupa (macacão, uniforme de xerife, colete com relógio de bolso, suspensórios + bandana) + mesmo contorno espesso `#1A1A1E`. |
| **Braços & Pernas** | **Tubos finos pretos (`#18181C`) estilo palito / *rubber-hose*** (`espessura ≈ 5%–7%` do diâmetro da cabeça). Pernas têm `~0.9–1.1 ×` a altura do tronco. | Sem articulações geométricas rígidas — curvam suavemente em *spline/IK* como borracha. |
| **Mãos & Pés** | Mãos: ponta arredondada simples ou "bolinha" preta quando segura objetos; Pés: traço curto dobrado em `L` ou sapatinho oval mínimo preto. | Mantém silhueta minimalista para o foco ficar 100% no **rosto** e nos **acessórios 3D**. |
| **Cabelo & Bigode** | Formas chapadas desenhadas direto na superfície da cabeça (franja lateral marrom `#5C3B28`, cabelo grisalho, barba branca, bigode espesso). | Sempre subordinado ao chapéu — o chapéu define o arquétipo do personagem instantaneamente. |
| **Acessórios 3D (Contraste Assinatura!)** | Chapéus (boné vermelho, Stetson com óculos aviador, quepe ferroviário listrado, chapéu-coco, cartola, capacete), ferramentas (marreta, machado, serra, bengala, luneta, carteira, jornal). | **Malhas 3D estilizadas com iluminação especular real do cenário**, criando o contraste marcante entre o corpo 2D/toon e o mundo 3D! |

---

## 2. Regras de Traço & Contorno (`LINE-01`)

- **Espessura do Contorno:** `4%–6%` do diâmetro da cabeça (equivalente a ~`5px–7px` em close-up `1080p`), consistente entre cabeça e tronco (obtido via *Inverted-Hull Solidify Outline* no Blender ou *Grease Pencil Line Art* com leve variação orgânica).
- **Cor do Traço:** Nunca preto puro `#000000` chapado sob luz; é `#18181E` a `#221E24` que interage levemente com a iluminação ambiente (ficando azulado à noite ou alaranjado sob luz neon/pôr do sol).
- **Traços Faciais (Olhos, Sobrancelhas, Boca):**
  - Olhos padrão: **duas elipses verticais pretas cheias** (`altura ≈ 1.4 × largura`) com afastamento confortável — quando expressam choque ou mania, viram **círculos brancos contornados de preto com pupilas puntiformes pretas** (`O O`).
  - Sobrancelhas: traços espessos flutuantes acima dos olhos (são o principal motor emocional — ângulo e altura mudam a emoção em 1 frame!).
  - Boca: traço fino preto em repouso/tristeza; forma em `D` branco com contorno preto e linha de dentes/língua em sorrisos largos ou gritos; elipse preta aberta em susto (`O`).
- **Efeito "Nuca" (Head Turn / Billboard Flip):** Quando o personagem olha para longe (ex.: Vídeo 2 `01:01.5`, Vídeo 3 `00:19.5`), o rosto não distorce em perspectiva 3D estranha — a cabeça gira suavemente ou alterna para uma **textura traseira limpa** (apenas cabelo + chapéu + contorno), e quando vira para a câmera, faz um *snap* expressivo (`~100–150ms`) de volta para o rosto!

---

## 3. Catálogo Completo de Expressões Faciais (`EXP-01` a `EXP-22`)

| ID | Nome | Olhos | Sobrancelhas | Boca | Sobreposições / Shaders | Referência nos Vídeos |
|---|---|---|---|---|---|---|
| `EXP-01` | **Focado / Determinado** | Elipses pretas levemente cobertas pela pálpebra superior | Inclinadas para o centro (`\ /`) em ângulo suave | Linha reta curta ou leve sorriso firme | — | V1 `00:00.0`, V2 `00:15.0`, V3 `00:00.0` |
| `EXP-02` | **Neutro / Observador** | Elipses pretas verticais simétricas | Levemente arqueadas e relaxadas | Curva sutil ou linha neutra | Pupilas/olhos deslocam horizontalmente para acompanhar objetos | V1 `00:04.0`, V1 `00:13.0` |
| `EXP-03` | **Deadpan / Impassível / Cansado** | Metade superior cortada por **pálpebra horizontal reta** (olho meio-fechado) | Planas ou levemente caídas nas pontas (`/ \`) | Tracinho horizontal curto (`—`) | Usado em piadas secas e quebra de 4ª parede | V1 `00:04.5`, V2 `00:06.5`, V2 `00:20.5`, V3 `00:20.5` |
| `EXP-04` | **Feliz / Orgulhoso (`^_^` ou `^D^`)** | Arcos fechados sorridentes (`^ ^`) ou elipses brilhantes | Altas e curvas | Sorriso aberto em `D` branco com contorno | Leve *bounce* vertical do tronco | V1 `00:37.0`, V2 `00:04.5`, V3 `00:27.5`, V3 `00:58.0` |
| `EXP-05` | **Chocado / Arregalado (`O_O`)** | Círculos brancos grandes com **pupilas pretas minúsculas** (ou círculos concêntricos) | Arqueadas muito alto, quase encostando no chapéu | Boca aberta em `O` ou linha tremida | Pode incluir tremor de cabeça de alta frequência | V1 `00:00.8`, V2 `00:13.5`, V3 `00:14.0`, V3 `01:04.5` |
| `EXP-06` | **Pânico / Suor Anime** | Círculos brancos com pupilas puntiformes desiguais ou tremidas | Caídas em desespero (`/ \`) | Boca em `O` ou ziguezague trêmulo (`~~~`) | **Gota azul-clara brilhante (`#7FD4FF`)** escorrendo na têmpora + chapéu pode voar | V2 `00:14.0`, V3 `00:29.5`, V3 `00:54.0` |
| `EXP-07` | **Vilão / Malicioso / Arrogante** | Semicerrados pela parte inferior ou afiados nas pontas | Muito inclinadas em `V` (`\ /`) | Sorriso largo pontudo exibindo dentes | Postura inclinada; pode segurar graveto/planta | V2 `00:08.5`, V2 `00:27.0`, V2 `00:33.0` |
| `EXP-08` | **Smug / Vitorioso / Cínico** | Pálpebras semicerradas confiantes, piscadela (`;`) ou **óculos escuros que caem sobre os olhos** | Uma sobrancelha erguida (assimetria!) | Sorriso de canto ou sorriso gigante brilhante | Óculos escuros (`V1 00:21.0`) ou brilho de moeda/dinheiro | V1 `00:21.0`, V2 `01:02.5`, V3 `00:11.0` |
| `EXP-09` | **Esforço Físico / Bracing (`>_<`)** | Fechados com força em formato `> <` | Pressionadas para baixo sobre os olhos | Dentes cerrados em barra branca ou careta | Usado ao marretar, desviar de trem, ou passar de cabeça para baixo | V2 `00:00.0`, V2 `00:56.5`, V3 `00:03.0` |
| `EXP-10` | **Irritado / Bravo** | Elipses ou círculos cobertos em diagonal pelas sobrancelhas | Grossas em `V` fechado (`\ /`) | Arco invertido (`∩`) ou dentes cerrados | Corpo rígido, punhos fechados | V1 `00:29.0`, V2 `00:33.5`, V3 `00:15.5` |
| `EXP-11` | **Fúria Anime / Boss Rage** | **Olhos brilhando vermelho neon (`#FF2A2A`) com bloom aditivo** | Sombra pesada sob a aba do chapéu | Boca rígida / bigode ereto | **Aura de raios vermelho-escuros/pretos** + chão rachando e detritos levitando | V1 `00:29.5–00:31.5` |
| `EXP-12` | **Maníaco / Desequilibrado** | **Olhos assimétricos** (um círculo gigante aberto `O` + um olho semicerrado `>`) | Uma muito alta, outra baixa | Sorriso largo torto com dentes | Expressão de "ideia insana" antes de ação absurda | V2 `00:15.5` |
| `EXP-13` | **Rosto Roxo de Raiva + Vapor** | Bravos sob sobrancelhas cerradas | `V` agressivo | Grade de dentes cerrados → `O` grande gritando | **Shader de gradiente roxo (`#8B2FC9`)** sobe do queixo até cobrir a cabeça + **2 nuvens brancas de vapor saindo das orelhas** | V3 `00:17.0–00:19.0` |
| `EXP-14` | **Gritando / Diálogo Intenso** | Abertos ou espremidos conforme sílaba | Inclinadas para o centro | **Lip-sync simplificado em 3 estados:** fechado → médio oval → `O` aberto | Sincronizado palavra a palavra com voz dublada | V3 `00:18.0`, V3 `00:46.5` |
| `EXP-15` | **Hipnotizado / Reflexo Ocular** | Olhos dilatados enormes | Relaxadas / congeladas | Boca neutra rígida | **Textura animada do objeto (seta neon vermelha) desenhada DENTRO dos dois olhos** + pálpebras caem em transe | V1 `00:53.0–00:54.0` |
| `EXP-16` | **Gargalhada / Zombaria** | Fechados em arco alto (`^ ^`) | Muito arqueadas | Boca enorme aberta com língua visível | Cabeça inclinada para trás + tremor rítmico vertical | V2 `00:21.5`, V3 `00:45.0` |
| `EXP-17` | **Dormindo / Roncando** | Fechados em linhas curvas para baixo (`U U`) ou horizontais | Relaxadas | Boca redonda pequena (`o` / `O`) pulsando com a respiração | Sentado largado em cadeira de praia | V2 `00:22.5–00:26.0` |
| `EXP-18` | **Espiando / Mirando (`>_o`)** | Um olho fechado apertado (`>`) + um olho colado na lente/luneta | Assimétricas | Leve sorriso concentrado | Prop 3D encostado no rosto (luneta) | V2 `00:21.0` |
| `EXP-19` | **Rastreamento Ocular (Eye Track)** | Elipses/pupilas deslizando juntas para extrema esquerda, direita ou baixo | Acompanham sutilmente a direção | Neutra | Usado para acompanhar pneu rolando (`V1 00:04.0`) ou mosca voando (`V2 00:06.5`) | V1 `00:04.0`, V2 `00:06.5` |
| `EXP-20` | **Confiança Brilhante (Eureca)** | Olhos brancos grandes com pupilas centradas brilhantes | Erguidas em expectativa | Sorriso largo confiante | Pisca duas vezes rápido (`100ms` cada) mantendo o sorriso | V3 `00:54.5–00:56.0` |
| `EXP-21` | **Alívio / Paz Zen** | Olhos fechados suaves (`— —` ou `^ ^`) | Relaxadas | Sorriso pequeno satisfeito | Usado ao sair do perigo ou saborear chá | V2 `00:57.5`, V3 `00:27.5` |
| `EXP-22` | **Desespero Silencioso (`= _ =`)** | Dois traços horizontais fechados espremidos | Caídas em arco triste | Linha curta comprimida | Transição entre choque (`EXP-06`) e determinação (`EXP-01`) | V2 `00:14.5` |

---

## 4. Mecânica de Animação das Expressões (Micro-Timing Medido em 10fps)

Diferente de vídeos simples que apenas trocam PNGs estáticos, a micro-análise de `v2_wallet_expressions.jpg` e `v3_hat_pop_and_blink.jpg` provou **4 técnicas essenciais** que dão vida orgânica aos rostos:

1. **Máscara Deslizante de Pálpebra (`Eyelid Mask`):** Em vez de pular bruscamente de feliz para cansado, uma barra branca com contorno inferior preto desliza sobre o topo das elipses dos olhos em **`3 a 6 frames` (`100–200ms`)** — visto claramente em `V2 00:06.0 → 00:06.4` (carteira vazia).
2. **Piscada Rápida Padrão (`Blink Cycle`):**
   - **Duração total:** `3 a 4 frames` (`100–133ms` @ `30fps`): `1 frame` fechando → `1–2 frames` fechado (`— —`) → `1 frame` abrindo.
   - **Frequência:** A cada `1.2s – 2.5s` em planos parados, ou **piscada dupla cômica** (`300ms` entre piscadas, visto em `V3 00:55.5` e `00:55.8`) para quebrar tensão ou reforçar ironia!
3. **Degradação / Escalada em 3–4 Estágios:** Emoções fortes nunca pulam do estado A para o D sem degraus visuais:
   - *Exemplo Carteira (`V2 00:05.0–00:06.5`):* Sorriso cheio → Pálpebra 30% → Pálpebra 50% + sorriso encolhe → Deadpan total + olhos rastreiam a mosca.
   - *Exemplo Fúria (`V1 00:29.0–00:30.0`):* Bravo branco → Olhos acendem vermelho → Raios e aura escura → Levitação do chão.
   - *Exemplo Rosto Roxo (`V3 00:16.5–00:18.0`):* Bravo branco → Gradiente roxo sobe 50% → Roxo 100% + dentes cerrados → Vapor duplo nas orelhas + boca `O` gritando.
4. **Lip-Sync Econômico (Apenas em Diálogo Real):** O narrador **não** move a boca dos personagens. A boca só faz lip-sync em falas curtas de personagens (`V3 00:18.0`, `V3 00:46.5`) usando **3 a 4 formas** (fechada, semiaberta, `O` aberta, dentes) trocadas em *step interpolation* sincronizada às sílabas fortes (a cada `~3–5 frames`).
