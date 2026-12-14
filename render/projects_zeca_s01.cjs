// ============================================================================
// SÉRIE ORIGINAL: ZECA, O ET NA CLT — TEMPORADA 1 (EP. 01 + EP. 02 OPÇÕES A & B)
// Estilo: 2D Chibi-Redondo ('chibi_round') | <= 60s | Auto-covers IG/TT/YT
// ============================================================================

const ZECA_UFO = { skin: '#6EE7B7', outfit: 'casual_purple', hair: 'alien' };
const ZECA     = { skin: '#6EE7B7', outfit: 'mercadinho',    hair: 'alien_cap' };
const CIDA     = { skin: '#E5B289', outfit: 'dona_cida',     hair: 'bun', glasses: true };
const CLIENTE  = { skin: '#D99E72', outfit: 'suit',          hair: 'slick' };
const FILA1    = { skin: '#C98A63', outfit: 'casual_yellow', hair: 'afro' };
const FILA2    = { skin: '#F3C8A8', outfit: 'casual_red',    hair: 'ponytail', hairColor: '#C9823A' };
const TONHO    = { skin: '#C68B59', outfit: 'mechanic',      hair: 'white_sides', mustache: true };
const LURDES   = { skin: '#E5B289', outfit: 'tia_lurdes',    hair: 'bun', hairColor: '#7C2D12' };
const JORGE    = { skin: '#D99E72', outfit: 'tio_jorge',     hair: 'slick', hairColor: '#475569', mustache: true, glasses: true };

module.exports = {
  AVATAR_CHAR: { ...ZECA, expr: 'happy', pose: 'wave' },
  PROJECTS: [
    {
      id: 'video_16_zeca_ep01_boleto',
      title: 'Zeca, o ET na CLT — Ep. 01: O Boleto',
      charStyle: 'chibi_round',
      subStyle: 'chibi',
      pianoStartBlock: 4,
      cover: {
        bgTheme: 'blue',
        floatType: 'stars',
        topBadge: { text: 'ZECA, O ET NA CLT • TEMP. 1 EP. 01', bg: '#4ADE80', fg: '#0F172A' },
        line1: 'UM ET VIROU CLT',
        line2: 'NO MERCADINHO!',
        line2Color: '#FDE047',
        prop: 'boleto_bomb',
        bottomPill: { text: 'ELE ACHOU QUE O BOLETO ERA BOMBA!', bg: '#DC2626', fg: '#FFFFFF', border: '#FDE047' },
        chars: [
          { ...ZECA, expr: 'shock', pose: 'hands_up', badge: 'ZECA • CLT', badgeColor: '#4ADE80' },
          { ...CIDA, expr: 'happy', pose: 'wave', badge: 'DONA CIDA', badgeColor: '#FDE047' }
        ]
      },
      segments: [
        {
          block: 1, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
          text: 'Relatório zero um pra Nave-Mãe. Minha nave quebrou no Brasil... e eu virei CLT.',
          subs: [
            {
              share: 0.56, text: 'Relatório 01: minha nave quebrou!', sfx: 'whoosh',
              visual: {
                bg: 'chibi_crash_site', cam: 'openingZoomOut', bgBlur: 6, epTag: 'EP. 01 • O BOLETO',
                chars: [{ ...ZECA_UFO, x: 310, y: 1455, scale: 1.15, expr: 'shock', pose: 'hands_up' }]
              }
            },
            {
              share: 0.44, text: 'E eu virei CLT no Brasil!', sfx: 'stamp',
              visual: {
                bg: 'sunburst:blue:stars', epTag: 'EP. 01 • O BOLETO', bigWord: 'VIREI CLT!', bigWordY: 500,
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.28, expr: 'happy', pose: 'wave' }]
              }
            }
          ]
        },
        {
          block: 1, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
          text: 'Sem dinheiro pra peça, vesti um boné de disfarce e arrumei emprego no mercadinho.',
          subs: [
            {
              share: 1.0, text: 'Vesti um boné de disfarce.', sfx: 'pop',
              visual: {
                bg: 'chibi_minimarket', bgBlur: 3, epTag: 'EP. 01 • O BOLETO',
                chars: [{ ...ZECA, x: 540, y: 1455, scale: 1.20, expr: 'smug', pose: 'wave', badge: 'DISFARCE 100%' }]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'female', rate: 1.08, padAfter: 0.08,
          text: 'Nossa, Zeca, você tá meio verdinho... toma um cafezinho que passa!',
          subs: [
            {
              share: 1.0, text: '“Você tá meio verdinho, Zeca!”', sfx: 'chime',
              visual: {
                bg: 'chibi_minimarket', epTag: 'EP. 01 • O BOLETO',
                chars: [
                  { ...CIDA, x: 340, y: 1445, scale: 1.12, expr: 'happy', pose: 'wave', talking: true },
                  { ...ZECA, x: 740, y: 1455, scale: 1.10, expr: 'happy_blink', lookX: -0.5 }
                ]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
          text: 'Disfarce perfeito. Até hoje cedo, quando descobri a arma mais perigosa da Terra.',
          subs: [
            {
              share: 0.45, text: 'Disfarce perfeito. Ninguém desconfia.', sfx: 'pop',
              visual: {
                bg: 'chibi_minimarket', bgBlur: 6, epTag: 'EP. 01 • O BOLETO',
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.24, expr: 'smug' }]
              }
            },
            {
              share: 0.55, text: 'Descobri a arma mais perigosa!', sfx: 'slam',
              visual: {
                bg: 'sunburst:red', cam: 'shake', epTag: 'EP. 01 • O BOLETO', boletoProp: { mode: 'bomb' }
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
          text: 'Um cliente entrou suando frio, tremendo, segurando um papel branco cheio de listras pretas.',
          subs: [
            {
              share: 1.0, text: 'Cliente entrou suando frio.', sfx: 'whoosh',
              visual: {
                bg: 'chibi_minimarket', epTag: 'EP. 01 • O BOLETO',
                chars: [
                  { ...CLIENTE, x: 340, y: 1455, scale: 1.14, expr: 'sweat', pose: 'hands_up' },
                  { ...ZECA,    x: 750, y: 1455, scale: 1.12, expr: 'shock', lookX: -0.6 }
                ]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'boss', rate: 1.15, padAfter: 0.08,
          text: 'Moço, passa rápido! Esse boleto vence hoje! Se passar da meia-noite eu tô morto!',
          subs: [
            {
              share: 1.0, text: '“Se passar da meia-noite tô morto!”', sfx: 'slam',
              visual: {
                bg: 'sunburst:red', cam: 'shake', epTag: 'EP. 01 • O BOLETO',
                chars: [{ ...CLIENTE, x: 540, y: 1465, scale: 1.30, expr: 'sweat', pose: 'hands_up', talking: true }]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
          text: 'Eu congelei! O papel explode à meia-noite!',
          subs: [
            {
              share: 1.0, text: 'O papel explode à meia-noite!', sfx: 'thud',
              visual: {
                bg: 'sunburst:dark:stars', cam: 'zoomIn', epTag: 'EP. 01 • O BOLETO', bigWord: '00:00 💥', bigWordY: 500,
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.28, expr: 'shock', pose: 'hands_up' }]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.14, padAfter: 0.55, // PAUSA CÔMICA ANTES DA VIRADA!
          text: 'Enfiei o boleto num balde de água... pra desarmar a bomba.',
          subs: [
            {
              share: 1.0, text: 'Enfiei o boleto num balde de água!', sfx: 'splash',
              visual: {
                bg: 'sunburst:blue:stars', cam: 'shake', epTag: 'EP. 01 • O BOLETO', boletoProp: { mode: 'wet' }
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.15, padAfter: 0.08,
          text: 'O cliente gritou. A fila inteira riu. Dona Cida explicou que boleto não explode — só cobra juros.',
          subs: [
            {
              share: 0.48, text: 'A fila inteira caiu na risada!', sfx: 'pop',
              visual: {
                bg: 'chibi_minimarket', epTag: 'EP. 01 • O BOLETO',
                chars: [
                  { ...FILA1,   x: 230, y: 1460, scale: 0.96, expr: 'happy_blink', pose: 'hands_up' },
                  { ...FILA2,   x: 470, y: 1460, scale: 0.96, expr: 'happy_blink', pose: 'wave' },
                  { ...CLIENTE, x: 785, y: 1455, scale: 1.06, expr: 'angry', pose: 'hands_up' }
                ]
              }
            },
            {
              share: 0.52, text: 'Não explode — só cobra juros.', sfx: 'chime',
              visual: {
                bg: 'chibi_minimarket', bgBlur: 5, epTag: 'EP. 01 • O BOLETO',
                chars: [
                  { ...CIDA, x: 340, y: 1445, scale: 1.10, expr: 'happy', pose: 'point' },
                  { ...ZECA, x: 740, y: 1455, scale: 1.12, expr: 'worried', lookX: -0.5 }
                ]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
          text: 'Pior que bomba espacial. Mas recebi meu salário e comprei um parafuso pra nave.',
          subs: [
            {
              share: 0.46, text: 'Ganhei meu primeiro salário!', sfx: 'ding',
              visual: {
                bg: 'sunburst:gold:money', epTag: 'EP. 01 • O BOLETO',
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.26, expr: 'stars', pose: 'hands_up', badge: 'SALÁRIO CLT!' }]
              }
            },
            {
              share: 0.54, text: 'Comprei 1 parafuso pra nave!', sfx: 'tada',
              visual: {
                bg: 'chibi_crash_site', bgBlur: 4, epTag: 'PEÇAS: 1 / 10',
                shipProgressProp: { parts: 1, total: 10, item: 'PARAFUSO' }
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.14, padAfter: 0.35,
          text: 'Faltam nove peças! Você escolhe o próximo episódio: comenta A, fita isolante... ou B, o grupo da família!',
          subs: [
            {
              share: 1.0, text: 'Comenta A ou B pro Ep. 02!', sfx: 'chime',
              visual: {
                bg: 'chibi_crash_site', bgBlur: 5, epTag: 'VOTE NO EP. 02',
                choiceCards: {
                  title: 'VOCÊ ESCOLHE O EP. 02!',
                  a: 'FITA ISOLANTE 🔧',
                  b: 'GRUPO DA FAMÍLIA 📱'
                },
                chars: [{ ...ZECA, x: 540, y: 1525, scale: 1.12, expr: 'happy', pose: 'wave' }]
              }
            }
          ]
        }
      ]
    },

    // ========================================================================
    // EPISÓDIO 02 — OPÇÃO A: A FITA ISOLANTE (Peças: 1/10 -> 2/10)
    // ========================================================================
    {
      id: 'video_17_zeca_ep02a_fita_isolante',
      title: 'Zeca, o ET na CLT — Ep. 02: A Fita Isolante (Opção A)',
      charStyle: 'chibi_round',
      subStyle: 'chibi',
      pianoStartBlock: 4,
      cover: {
        bgTheme: 'red',
        floatType: 'stars',
        topBadge: { text: 'ZECA, O ET NA CLT • TEMP. 1 EP. 02', bg: '#4ADE80', fg: '#0F172A' },
        line1: 'FITA ISOLANTE',
        line2: 'SALVOU A NAVE!',
        line2Color: '#FDE047',
        prop: 'fita_isolante',
        bottomPill: { text: 'SEU TONHO CONSERTOU EM 10s!', bg: '#0F172A', fg: '#FDE047', border: '#4ADE80' },
        chars: [
          { ...ZECA,  expr: 'stars', pose: 'hands_up', badge: 'ZECA • CLT', badgeColor: '#4ADE80' },
          { ...TONHO, expr: 'smug',  pose: 'wave',     badge: 'SEU TONHO',  badgeColor: '#FDE047' }
        ]
      },
      segments: [
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Relatório zero dois pra Nave-Mãe. Descobri a tecnologia mais avançada do universo... por cinco reais.',
          subs: [
            {
              share: 0.52, text: 'Relatório 02 pra Nave-Mãe!', sfx: 'whoosh',
              visual: {
                bg: 'chibi_crash_site', cam: 'openingZoomOut', bgBlur: 6, epTag: 'EP. 02 • FITA ISOLANTE',
                chars: [{ ...ZECA, x: 310, y: 1455, scale: 1.16, expr: 'shock', pose: 'hands_up' }]
              }
            },
            {
              share: 0.48, text: 'Tecnologia suprema por R$ 5!', sfx: 'tada',
              visual: {
                bg: 'sunburst:gold:stars', epTag: 'EP. 02 • FITA ISOLANTE', fitaIsolanteProp: { mode: 'holy' }
              }
            }
          ]
        },
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'O reator da nave rachou. Tentei soldar a laser... e só derreti a churrasqueira.',
          subs: [
            {
              share: 0.50, text: 'O reator de plasma rachou!', sfx: 'slam',
              visual: {
                bg: 'sunburst:dark:stars', cam: 'shake', epTag: 'EP. 02 • FITA ISOLANTE', reactorProp: { mode: 'broken' }
              }
            },
            {
              share: 0.50, text: 'Só derreti a churrasqueira...', sfx: 'thud',
              visual: {
                bg: 'chibi_crash_site', bgBlur: 3, epTag: 'EP. 02 • FITA ISOLANTE',
                chars: [{ ...ZECA_UFO, x: 340, y: 1460, scale: 1.20, expr: 'sweat', pose: 'sad_slump', badge: 'LASER FALHOU!' }]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'female', rate: 1.12, padAfter: 0.08,
          text: 'Zeca, esse seu fogão tá soltando faísca! Chama o Seu Tonho da oficina!',
          subs: [
            {
              share: 1.0, text: '“Chama o Seu Tonho da oficina!”', sfx: 'chime',
              visual: {
                bg: 'chibi_minimarket', epTag: 'EP. 02 • FITA ISOLANTE',
                chars: [
                  { ...CIDA, x: 340, y: 1445, scale: 1.12, expr: 'happy', pose: 'point', talking: true },
                  { ...ZECA, x: 745, y: 1455, scale: 1.12, expr: 'worried', lookX: -0.5 }
                ]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Eu avisei que era física impossível. Aí chegou Seu Tonho, de chinelo, mascando palito.',
          subs: [
            {
              share: 0.46, text: 'Física galáctica impossível!', sfx: 'pop',
              visual: {
                bg: 'chibi_oficina', bgBlur: 4, epTag: 'EP. 02 • FITA ISOLANTE',
                chars: [{ ...ZECA, x: 540, y: 1460, scale: 1.22, expr: 'shock', pose: 'hands_up' }]
              }
            },
            {
              share: 0.54, text: 'Chegou Seu Tonho, de chinelo!', sfx: 'stamp',
              visual: {
                bg: 'chibi_oficina', cam: 'zoomIn', epTag: 'EP. 02 • FITA ISOLANTE',
                chars: [{ ...TONHO, x: 540, y: 1465, scale: 1.26, expr: 'smug', pose: 'wave', badge: 'SEU TONHO • RAIZ' }]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'elder', rate: 1.14, padAfter: 0.08,
          text: 'Relaxa, verdinho... isso é falta de pressão. Segura a lanterna!',
          subs: [
            {
              share: 1.0, text: '“Segura a lanterna!”', sfx: 'pop',
              visual: {
                bg: 'chibi_crash_site', bgBlur: 4, epTag: 'EP. 02 • FITA ISOLANTE',
                chars: [
                  { ...TONHO, x: 340, y: 1455, scale: 1.14, expr: 'happy', pose: 'wave', talking: true },
                  { ...ZECA,  x: 745, y: 1455, scale: 1.12, expr: 'shock', lookX: -0.6 }
                ]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
          text: 'Sem manual. Sem laser. Só sacou fita isolante preta e um arame.',
          subs: [
            {
              share: 0.48, text: 'Sem manual. Sem laser!', sfx: 'slam',
              visual: {
                bg: 'sunburst:red', cam: 'shake', epTag: 'EP. 02 • FITA ISOLANTE', bigWord: 'SEM MANUAL!', bigWordY: 500,
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.28, expr: 'shock', pose: 'hands_up' }]
              }
            },
            {
              share: 0.52, text: 'Só fita preta e arame!', sfx: 'whoosh',
              visual: {
                bg: 'sunburst:blue:stars', epTag: 'EP. 02 • FITA ISOLANTE', fitaIsolanteProp: { mode: 'action' }
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.16, padAfter: 0.50,
          text: 'Deu três voltas, mordeu o fio... e deu um tapinha na nave.',
          subs: [
            {
              share: 1.0, text: 'Três voltas... e um tapinha!', sfx: 'thud',
              visual: {
                bg: 'chibi_crash_site', cam: 'shake', epTag: 'EP. 02 • FITA ISOLANTE', bigWord: 'TAPINHA!', bigWordY: 485,
                chars: [
                  { ...TONHO, x: 340, y: 1460, scale: 1.14, expr: 'happy_blink', pose: 'point' },
                  { ...ZECA,  x: 745, y: 1460, scale: 1.12, expr: 'sweat', pose: 'hands_up', lookX: -0.5 }
                ]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'O reator ligou no dobro da potência! A Nave-Mãe até travou tentando entender!',
          subs: [
            {
              share: 0.54, text: 'Reator em 200% de potência!', sfx: 'tada',
              visual: {
                bg: 'sunburst:gold:stars', cam: 'zoomIn', epTag: 'EP. 02 • FITA ISOLANTE', reactorProp: { mode: 'taped' }, confetti: true
              }
            },
            {
              share: 0.46, text: 'A Nave-Mãe até travou!', sfx: 'ding',
              visual: {
                bg: 'sunburst:dark:stars', epTag: 'EP. 02 • FITA ISOLANTE',
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.28, expr: 'stars', pose: 'hands_up', badge: 'ENERGIA 200%!' }]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Cientistas levaram mil anos. Seu Tonho resolveu em dez segundos por um cafezinho.',
          subs: [
            {
              share: 0.48, text: 'Resolveu em 10 segundos!', sfx: 'chime',
              visual: {
                bg: 'chibi_minimarket', bgBlur: 4, epTag: 'EP. 02 • FITA ISOLANTE',
                chars: [
                  { ...TONHO, x: 230, y: 1460, scale: 0.98, expr: 'happy_blink', pose: 'wave' },
                  { ...CIDA,  x: 540, y: 1455, scale: 0.98, expr: 'happy', pose: 'wave' },
                  { ...ZECA,  x: 840, y: 1460, scale: 0.98, expr: 'stars', pose: 'hands_up' }
                ]
              }
            },
            {
              share: 0.52, text: 'Peça 2 de 10 garantida!', sfx: 'tada',
              visual: {
                bg: 'chibi_crash_site', bgBlur: 4, epTag: 'PEÇAS: 2 / 10',
                shipProgressProp: { parts: 2, total: 10, item: 'FITA ISOLANTE' }
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.32,
          text: 'Faltam oito peças! Você escolhe o episódio três: comenta A, vale-transporte... ou B, grupo da família!',
          subs: [
            {
              share: 1.0, text: 'Comenta A ou B pro Ep. 03!', sfx: 'chime',
              visual: {
                bg: 'chibi_crash_site', bgBlur: 5, epTag: 'VOTE NO EP. 03',
                choiceCards: {
                  title: 'VOCÊ ESCOLHE O EP. 03!',
                  a: 'VALE-TRANSPORTE',
                  b: 'GRUPO DA FAMÍLIA'
                },
                chars: [{ ...ZECA, x: 540, y: 1525, scale: 1.12, expr: 'happy', pose: 'wave' }]
              }
            }
          ]
        }
      ]
    },

    // ========================================================================
    // EPISÓDIO 02 — OPÇÃO B: O GRUPO DA FAMÍLIA (Peças: 1/10 -> 2/10)
    // ========================================================================
    {
      id: 'video_18_zeca_ep02b_grupo_familia',
      title: 'Zeca, o ET na CLT — Ep. 02: O Grupo da Família (Opção B)',
      charStyle: 'chibi_round',
      subStyle: 'chibi',
      pianoStartBlock: 4,
      cover: {
        bgTheme: 'green',
        floatType: 'stars',
        topBadge: { text: 'ZECA, O ET NA CLT • TEMP. 1 EP. 02', bg: '#FDE047', fg: '#0F172A' },
        line1: 'O ET ENTROU NO',
        line2: 'GRUPO DA FAMÍLIA!',
        line2Color: '#FDE047',
        prop: 'zap_bomdia',
        bottomPill: { text: 'ELE ACHOU QUE ERA CÓDIGO DE GUERRA!', bg: '#DC2626', fg: '#FFFFFF', border: '#FDE047' },
        chars: [
          { ...ZECA, expr: 'shock', pose: 'hands_up', badge: 'ZECA • CLT', badgeColor: '#4ADE80' },
          { ...CIDA, expr: 'happy', pose: 'wave',     badge: 'DONA CIDA',  badgeColor: '#FDE047' }
        ]
      },
      segments: [
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Relatório zero dois pra Nave-Mãe. Fui infiltrado na rede mais perigosa da Terra... o grupo da família.',
          subs: [
            {
              share: 0.50, text: 'Relatório 02: rede secreta!', sfx: 'whoosh',
              visual: {
                bg: 'chibi_crash_site', cam: 'openingZoomOut', bgBlur: 6, epTag: 'EP. 02 • GRUPO DA FAMÍLIA',
                chars: [{ ...ZECA, x: 310, y: 1455, scale: 1.16, expr: 'shock', pose: 'hands_up' }]
              }
            },
            {
              share: 0.50, text: 'O temido Grupo da Família!', sfx: 'ding',
              visual: {
                bg: 'sunburst:green:stars', epTag: 'EP. 02 • GRUPO DA FAMÍLIA', zapGroupProp: { mode: 'bomdia' }
              }
            }
          ]
        },
        {
          block: 1, speaker: 'female', rate: 1.12, padAfter: 0.08,
          text: 'Zeca, te coloquei no zap da família! Agora você é de casa!',
          subs: [
            {
              share: 1.0, text: '“Te coloquei no zap da família!”', sfx: 'chime',
              visual: {
                bg: 'chibi_minimarket', epTag: 'EP. 02 • GRUPO DA FAMÍLIA',
                chars: [
                  { ...CIDA, x: 340, y: 1445, scale: 1.12, expr: 'happy', pose: 'wave', talking: true },
                  { ...ZECA, x: 745, y: 1455, scale: 1.12, expr: 'happy_blink', lookX: -0.5 }
                ]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Achei que era amizade. Até cinco e quarenta da manhã, quando o celular explodiu.',
          subs: [
            {
              share: 0.48, text: 'Achei que era amizade...', sfx: 'pop',
              visual: {
                bg: 'chibi_minimarket', bgBlur: 5, epTag: 'EP. 02 • GRUPO DA FAMÍLIA',
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.24, expr: 'smug', badge: 'TUDO CALMO' }]
              }
            },
            {
              share: 0.52, text: '05:40 da manhã vibrando!', sfx: 'slam',
              visual: {
                bg: 'chibi_phone_glow', cam: 'shake', epTag: 'EP. 02 • GRUPO DA FAMÍLIA', clock: '05:40',
                chars: [{ ...ZECA, x: 540, y: 1520, scale: 1.12, expr: 'shock', pose: 'hands_up' }]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Quarenta fotos de girassol escrito Bom Dia... e um áudio de seis minutos do Tio Jorge.',
          subs: [
            {
              share: 0.52, text: '40 fotos de girassol: BOM DIA!', sfx: 'pop',
              visual: {
                bg: 'sunburst:gold:stars', epTag: 'EP. 02 • GRUPO DA FAMÍLIA', zapGroupProp: { mode: 'bomdia' }
              }
            },
            {
              share: 0.48, text: 'E um áudio de 6 minutos!', sfx: 'thud',
              visual: {
                bg: 'sunburst:dark:stars', cam: 'shake', epTag: 'EP. 02 • GRUPO DA FAMÍLIA', zapGroupProp: { mode: 'audio' }
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.06,
          text: 'Eu saquei na hora! Flor brilhante com café? Isso é código secreto de ataque!',
          subs: [
            {
              share: 0.44, text: 'Código secreto de ataque!', sfx: 'slam',
              visual: {
                bg: 'sunburst:red', cam: 'zoomIn', epTag: 'EP. 02 • GRUPO DA FAMÍLIA', bigWord: 'CÓDIGO SECRETO!', bigWordY: 495,
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.28, expr: 'shock', pose: 'hands_up' }]
              }
            },
            {
              share: 0.56, text: 'Scanner alienígena em alerta!', sfx: 'whoosh',
              visual: {
                bg: 'sunburst:dark:stars', epTag: 'EP. 02 • GRUPO DA FAMÍLIA', zapGroupProp: { mode: 'decode' }
              }
            }
          ]
        },
        {
          block: 3, speaker: 'elder', rate: 1.14, padAfter: 0.08,
          text: 'Repassa pra dez amigos, senão o Wi-Fi cai hoje à noite!',
          subs: [
            {
              share: 1.0, text: '“Repassa pra 10 amigos!”', sfx: 'pop',
              visual: {
                bg: 'chibi_phone_glow', cam: 'shake', epTag: 'EP. 02 • GRUPO DA FAMÍLIA',
                chars: [
                  { ...JORGE, x: 340, y: 1455, scale: 1.14, expr: 'sweat', pose: 'point', talking: true, badge: 'TIO JORGE' },
                  { ...ZECA,  x: 745, y: 1455, scale: 1.12, expr: 'shock', pose: 'hands_up', lookX: -0.6 }
                ]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.16, padAfter: 0.50,
          text: 'Entrei em pânico... e mandei o mapa da galáxia no grupo pra pedir paz!',
          subs: [
            {
              share: 1.0, text: 'Mandei o mapa da galáxia!', sfx: 'stamp',
              visual: {
                bg: 'sunburst:blue:stars', cam: 'shake', epTag: 'EP. 02 • GRUPO DA FAMÍLIA', bigWord: 'ENVIEI O MAPA!', bigWordY: 490,
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.28, expr: 'sweat', pose: 'hands_up' }]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Ninguém desconfiou! A Tia Lurdes só respondeu: que figurinha linda, Zeca, manda mais!',
          subs: [
            {
              share: 0.46, text: 'Ninguém desconfiou de nada!', sfx: 'chime',
              visual: {
                bg: 'chibi_minimarket', epTag: 'EP. 02 • GRUPO DA FAMÍLIA',
                chars: [
                  { ...LURDES, x: 230, y: 1460, scale: 0.98, expr: 'happy_blink', pose: 'hands_up', badge: 'TIA LURDES' },
                  { ...CIDA,   x: 540, y: 1455, scale: 0.98, expr: 'happy', pose: 'wave' },
                  { ...ZECA,   x: 840, y: 1460, scale: 0.98, expr: 'worried', lookX: -0.5 }
                ]
              }
            },
            {
              share: 0.54, text: '“Que figurinha linda, Zeca!”', sfx: 'ding',
              visual: {
                bg: 'sunburst:gold:stars', epTag: 'EP. 02 • GRUPO DA FAMÍLIA', zapGroupProp: { mode: 'reply' }, confetti: true
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'O grupo alcança mais que minha nave. E ainda ganhei uma antena do Tio Jorge!',
          subs: [
            {
              share: 0.46, text: 'Ganhei uma antena do Tio Jorge!', sfx: 'ding',
              visual: {
                bg: 'sunburst:gold:money', epTag: 'EP. 02 • GRUPO DA FAMÍLIA',
                chars: [{ ...ZECA, x: 540, y: 1465, scale: 1.26, expr: 'stars', pose: 'hands_up', badge: 'ANTENA GRÁTIS!' }]
              }
            },
            {
              share: 0.54, text: 'Peça 2 de 10 garantida!', sfx: 'tada',
              visual: {
                bg: 'chibi_crash_site', bgBlur: 4, epTag: 'PEÇAS: 2 / 10',
                shipProgressProp: { parts: 2, total: 10, item: 'ANTENA DE SINAL' }
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.32,
          text: 'Faltam oito peças! Você escolhe o episódio três: comenta A, fita isolante... ou B, vale-transporte!',
          subs: [
            {
              share: 1.0, text: 'Comenta A ou B pro Ep. 03!', sfx: 'chime',
              visual: {
                bg: 'chibi_crash_site', bgBlur: 5, epTag: 'VOTE NO EP. 03',
                choiceCards: {
                  title: 'VOCÊ ESCOLHE O EP. 03!',
                  a: 'FITA ISOLANTE',
                  b: 'VALE-TRANSPORTE'
                },
                chars: [{ ...ZECA, x: 540, y: 1525, scale: 1.12, expr: 'happy', pose: 'wave' }]
              }
            }
          ]
        }
      ]
    }
  ]
};
