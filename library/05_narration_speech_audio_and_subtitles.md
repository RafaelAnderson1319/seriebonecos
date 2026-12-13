# Módulo 05 — Narração, Fala, Fórmula de Roteiro, Legendas & Áudio

Este módulo reúne os padrões exatos de roteiro, fala, mixagem sonora e legendagem que explicam a retenção altíssima desses 3 vídeos.

---

## 1. A Fórmula Narrativa em 6 Atos (`STORY-6ACT`)

Os 3 vídeos seguem **milimetricamente** a mesma arquitetura de roteiro de `59s–65s`:

| Ato | Janela | Objetivo Psicológico | Frase-Padrão / Gatilho Validado |
|---|---|---|---|
| **Ato 1 — Hook *In Medias Res*** | `00:00 – 00:03.5` | Começar **no meio de uma ação estranha e contraintuitiva**, sem "Oi pessoal" ou introdução. Gerar curiosidade imediata ("Por que ele fez isso?!"). | V1: *"If you plant a tree beside an empty road, cars will steer right into it."*<br>V2: *"He bent the roller coaster's loop out of shape."*<br>V3: *"He sawed gaps into a railroad every 39 feet."* |
| **Ato 2 — Ponte `"You see..."` & Stakes** | `00:03.5 – 00:11` | Explicar o contexto e o que está em jogo com a ponte conversacional assinatura **`"You see..."`**, presente em **100% dos 3 vídeos**! | V1 (`0:04`): *"You see, the road runs dead straight..."*<br>V2 (`0:02.5`): *"You see, it's the first ride ever..."*<br>V3 (`0:03`): *"You see, two companies are racing..."* |
| **Ato 3 — Escalada, Conflito & Sabotagem** | `00:11 – 00:35` | Introduzir um antagonista (Rival / Chefe / Problema que piora quando tentam consertar) e empilhar 2 a 3 gags visuais crescentes. | Seta neon dobra acidentes + guincheiro fica rico + xerife em fúria; Rival copia e sabota o loop; Chefe fica roxo gritando + jornal humilha + passageiros fogem. |
| **Ato 4 — Cliffhanger / Ponto de Virada** | `00:35 – 00:42` | O momento da verdade chega — parece que o protagonista vai falhar ou o absurdo se repete. | Xerife bate até no toco (`V1`); Carrinho sobe a colina e vê o loop estreito (`V2`); Verão chega e as frestas encolhem (`V3`). |
| **Ato 5 — Revelação Científica Visual** | `00:42 – 00:57` | Explicar a física/psicologia real em **2 frases simples usando analogias do cotidiano + mudança visual de cena/shader** (chuva POV, carro na curva, shader térmico). | *"Sticks out like a lighthouse"* (`V1`); *"Hairpin turn at 5 vs 60"* (`V2`); *"A coin... barely a sheet of paper... groaning in the sun"* (`V3`). |
| **Ato 6 — Payoff Explosivo & Cômico** | `00:57 – 01:05` | Fechar com recompensa emocional instantânea (o "errado" vence / o "perfeito" explode) + última reação facial cômica. | Xerife bate no toco de novo (`V1`); Rival explode em cogumelo + Inventor sorri cínico (`V2`); Trem do Rival cai no abismo e explode + Engenheiro boquiaberto (`V3`). |

---

## 1B. Fórmula Oficial de Roteiro do Usuário (`STORY-4PILLAR` — Ritmo Ultrarrápido `1.0s–1.5s/cena`)

Além da estrutura de 6 atos das referências originais, adotamos a **fórmula oficial de 4 pilares em 60 segundos** com alta densidade visual:

1. **Uma história absurda (`00:00 – 00:05`):** Abertura *in medias res* jogando o fato mais inacreditável logo nos primeiros segundos.
2. **Ano. Lugar. Hora (`00:05 – 00:13`):** Âncora factual precisa (data, cidade e horário exato) + regra/premissa insana do evento real.
3. **O problema cresce (`00:13 – 00:43`):** Efeito bola de neve com 3–4 sub-eventos cômicos crescentes e escalada de absurdo.
4. **Virada (`00:43 – 01:00`):** Revelação inesperada / ironia histórica real + punchline final seca.

- **Ritmo de Cenas:** `1.0s` a `1.5s` por cena (`~44 a 52 cenas` por minuto), cada cena carregando **1 única ideia visual clara** (`3–5 palavras` faladas por cena).

---

## 2. Cadência de Narração, Voz & Diálogos (`VO-01`)

| Métrica | Valores Medidos nos 3 Vídeos |
|---|---|
| **Velocidade de Fala (WPM)** | `198 – 212 WPM` (~`3.3 – 3.5 palavras/s` incluindo micro-pausas) |
| **Perfil do Narrador** | Voz masculina calorosa, clara, ritmo de contador de histórias envolvente (tom curioso no Hook → leve ironia nas piadas → seriedade didática na explicação → punchline seca no final). |
| **Perguntas Retóricas** | Usadas no meio do vídeo para resetar a atenção (`~0:19` ou `~0:42`): *"Does he know what he's doing? Not really."* (`V2`) / *"So how does this keep happening?"* (`V1`). |
| **Diálogos de Personagem (Opcional, máx. 1–2 por vídeo)** | No Vídeo 3, o Chefe tem **2 falas curtas dubladas com voz caricata mais grave/áspera** (`"You're wrecking my railroad!"` e `"See? Even your gaps know you were wrong."`). Sempre curtas (`< 2.5s`) com lip-sync simples de 3 estados. |
| **Regra de Zero Silêncio Morto** | `silences: []` (`-35dB / 0.18s`) em **todos os 3 vídeos**. Entre frases do narrador (pausas de `0.15s–0.40s`), o espaço é preenchido imediatamente por um **Foley de impacto ou trilha subindo**. |

---

### Perfil Vocal Validado pelo Usuário (`VO-REF-PTBR` — Referência `ssstik.io_1796671185883.mp4`)

- **Timbre:** Voz masculina **grave/barítono quente, aveludada e próxima do microfone** (efeito proximidade de podcast / contador de histórias calmo com autoridade).
- **Voz Neural Local Equivalente:** `en-US-BrianMultilingualNeural` com `pitch: "-4Hz"`, `rate: 1.08–1.14` (ZERO `atempo` no ffmpeg!).
- **Cadeia de EQ & Dinâmica (Broadcast Warmth):**
  - `highpass=f=70` (limpa rumble grave)
  - `equalizer=f=150:t=q:w=1.1:g=3.5` (calor e corpo barítono de microfone condensador)
  - `equalizer=f=420:t=q:w=1.5:g=-1.5` (remove som "encaixotado")
  - `equalizer=f=3800:t=q:w=1.2:g=2.0` (presença limpa e dicção)
  - `acompressor=threshold=-18dB:ratio=2.8:attack=8:release=70` + `loudnorm=I=-16:TP=-2.0`
- **Cadência & Pausas Dramáticas:** Ritmo seguro e controlado (~`163–175 WPM`, sem correria) com **pausas intencionais de `0.22s–0.30s`** antes de revelações, números e viradas.
- **Mixagem com Trilha:** BGM discreta e atmosférica (`~ -22 dB`), deixando a voz grave 100% em primeiro plano.

---

## 3. Especificação Exata de Legendas (`SUB-01`)

Idêntica nos 3 vídeos:
- **Posição:** Centralizada horizontalmente (`X = 50%`), zona segura centro-inferior (`Y ≈ 74% – 78%` da altura do quadro, acima da UI do YouTube Shorts/TikTok/Reels).
- **Agrupamento:** **1 a 3 palavras por bloco** (média `1.8 palavras`), sincronizadas quase palavra por palavra ao áudio.
- **Tipografia:** Sans-serif geométrica/arredondada **ExtraBold / Black** (ex.: `Montserrat ExtraBold`, `Poppins ExtraBold`, `Arial Rounded MT Bold`), *Sentence case* com pontuação normal (vírgulas, pontos finais, interrogações).
- **Cores & Contorno:**
  - Preenchimento: Branco puro `#FFFFFF`
  - Traço externo (*Stroke*): Preto `#000000` espesso (`~9px–12px` em `1080×1920`, *paint-order: stroke fill*)
  - Sombra suave: `0px 3px 6px rgba(0,0,0,0.65)`
  - **Sem caixa de fundo, sem highlight amarelo ou animações exageradas de salto** — limpa e discreta para não competir com o 3D e as expressões faciais!

---

## 4. Mixagem de Áudio & Catálogo de Foley/SFX (`SFX-01` a `SFX-14`)

- **Loudness Alvo:** Mean `-16.8` a `-17.0 dB` (equivalente a `~ -14 LUFS` integrado), True Peak `-2.0` a `-2.2 dB`, Stereo `48 kHz`.
- **Trilha Musical (BGM):** Instrumental leve estilo *pizzicato / marimba / acoustic storytelling* (`~ -22` a `-26 dB` sob a voz) que muda de textura no Ato 5 (fica mais misteriosa/tensa na explicação científica) e cresce no Ato 6 antes da explosão.

| ID | Efeito Sonoro (Foley/SFX) | Gatilho Visual |
|---|---|---|
| `SFX-01` | **Pop / Drop Pesado (`THUD + WHOOSH`)** | Árvore surgindo instantaneamente (`V1 0:00.5`), reparo mágico do carro (`V1 0:36.8`). |
| `SFX-02` | **Colisão Veicular + Pneu Quicando** | Derrapagem curta + batida metálica seca + som cômico de pneu rolando (`V1 0:03`, `0:10.5`, `0:16`, `0:27.5`, `0:41`). |
| `SFX-03` | **Flip Mecânico / Placa (`CLACK`)** | Placa `DAYS SINCE LAST CRASH` virando `7 → 0` (`V1 0:11.4`), calendário `MAY → JULY` (`V3 0:42`). |
| `SFX-04` | **Neon Ligando (`BUZZ + CLICK`)** | Lâmpadas sequenciais da seta acendendo (`V1 0:13–0:15`, `0:50`). |
| `SFX-05` | **Caixa Registradora + Papel (`CHA-CHING!`)** | Chuva de dinheiro no guincheiro (`V1 0:21.0`), sacos de dinheiro (`V3 0:11.0`). |
| `SFX-06` | **Fúria Anime + Raio + Onda de Choque** | Sub-bass crescendo + eletricidade estalando + trovão seco no machado + corte cortante + boom de nuvens abrindo (`V1 0:29.5–0:32.5`). |
| `SFX-07` | **Zoom Sub-Bass / Portal (`WHOOSH`)** | Zoom exponencial na pupila (`V1 0:42.8`), voo FPV no cânion (`V3 0:08.5–0:10.5`). |
| `SFX-08` | **Chuva + Limpador de Para-brisa** | Ambiente contínuo de chuva + *shwip-thump* rítmico marcando o transe (`V1 0:44–0:58`). |
| `SFX-09` | **Marretada / Prego no Trilho (`CLANG!`)** | Impacto metálico ressonante + faíscas (`V2 0:00`, `0:16`, `V3 0:25.5`). |
| `SFX-10` | **Mosca Zumbindo / Arbusto Seco (Gag de Vazio)** | Carteira vazia (`V2 0:06.5`), estação deserta (`V3 0:35.5`). |
| `SFX-11` | **Catraca Metálica + Graveto Quebrando (`SNAP!`)** | Rival esmagando o loop (`V2 0:23–0:26`) e quebrando graveto (`V2 0:27.5`). |
| `SFX-12` | **Chaleira / Vapor nas Orelhas (`PSSSHH!`)** | Rosto do chefe ficando roxo de raiva (`V3 0:17.5`). |
| `SFX-13` | **Metal Gemendo + Rebite + Chapéu (`PING + BOING`)** | Dilatação térmica nos trilhos + parafuso soltando + cartola voando (`V3 0:50–0:54`). |
| `SFX-14` | **Explosão Cogumelo Massiva (`KABOOM!`)** | Clímax cômico final com sub-bass profundo e reverberação de vale (`V2 1:01`, `V3 1:04.2`). |
