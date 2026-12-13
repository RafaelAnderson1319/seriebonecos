// ============================================================================
// SÉRIE ORIGINAL: ZECA, O ET NA CLT — TEMPORADA 1, EPISÓDIO 01 ("O BOLETO")
// Estilo: 2D Chibi-Redondo ('chibi_round') | <= 60s | Auto-covers IG/TT/YT
// ============================================================================

const ZECA_UFO = { skin: '#6EE7B7', outfit: 'casual_purple', hair: 'alien' };
const ZECA     = { skin: '#6EE7B7', outfit: 'mercadinho',    hair: 'alien_cap' };
const CIDA     = { skin: '#E5B289', outfit: 'dona_cida',     hair: 'bun', glasses: true };
const CLIENTE  = { skin: '#D99E72', outfit: 'suit',          hair: 'slick' };
const FILA1    = { skin: '#C98A63', outfit: 'casual_yellow', hair: 'afro' };
const FILA2    = { skin: '#F3C8A8', outfit: 'casual_red',    hair: 'ponytail', hairColor: '#C9823A' };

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
    }
  ]
};
