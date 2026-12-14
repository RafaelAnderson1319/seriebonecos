// ============================================================================
// SÉRIE ORIGINAL #2: MENTIRA NA TESTA — TEMPORADA 1, EPISÓDIO 01 ("O CHEFE LADRÃO")
// Estilo: 2D Blocky ('blocky' — "Testa Zerada") | <= 60s | Auto-covers IG/TT/YT
// ============================================================================

const LUCAS    = { skin: '#EBC09A', outfit: 'intern',     hair: 'slick' };
const RICARDO  = { skin: '#D99E72', outfit: 'suit',       hair: 'slick' };
const HENRIQUE = { skin: '#E5B289', outfit: 'investor',   hair: 'white_sides', mustache: true, glasses: true };
const PATRICIA = { skin: '#F0C8A8', outfit: 'clara_exec', hair: 'bun', glasses: true };

module.exports = {
  PROJECTS: [
    {
      id: 'video_19_mentira_ep01_chefe_ladrao',
      title: 'Mentira na Testa — Ep. 01: O Chefe Ladrão',
      charStyle: 'blocky',
      subStyle: 'blocky',
      pianoStartBlock: 4,
      cover: {
        bgTheme: 'dark',
        floatType: 'stars',
        topBadge: { text: 'MENTIRA NA TESTA • TEMP. 1 EP. 01', bg: '#EF4444', fg: '#FFFFFF' },
        line1: 'ELE VÊ MENTIRAS',
        line2: 'NA TESTA DE TODOS!',
        line2Color: '#4ADE80',
        prop: 'lie_hud',
        bottomPill: { text: 'O CHEFE ROUBOU O PROJETO AO VIVO!', bg: '#DC2626', fg: '#FFFFFF', border: '#FDE047' },
        chars: [
          { ...LUCAS,   expr: 'smug',  pose: 'point',    badge: 'VERDADE ✓', badgeColor: '#4ADE80', badgePill: true },
          { ...RICARDO, expr: 'sweat', pose: 'hands_up', badge: 'MENTIRA!',  badgeColor: '#EF4444', badgePill: true }
        ]
      },
      segments: [
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Tomei um choque na cafeteira da firma... e passei a ver as mentiras escritas na testa.',
          subs: [
            {
              share: 0.50, text: 'Choque na cafeteira da firma!', sfx: 'boom',
              visual: {
                bg: 'breakroom', cam: 'zoomIn',
                heroTitle: ['MENTIRA', 'NA TESTA', 'EP. 01'],
                chars: [{ ...LUCAS, x: 540, y: 1470, scale: 1.24, expr: 'shock', pose: 'hands_up' }]
              }
            },
            {
              share: 0.50, text: 'Passei a ver mentiras na testa!', sfx: 'slam',
              visual: {
                bg: 'sunburst:dark:stars', cam: 'shake', epTag: 'MENTIRA NA TESTA • EP. 01',
                lieDetectorProp: { mode: 'coffee_shock' }
              }
            }
          ]
        },
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Qualquer frase falsa acende um alerta vermelho. O problema? Só eu enxergo.',
          subs: [
            {
              share: 0.54, text: 'Frase falsa acende em vermelho!', sfx: 'stamp',
              visual: {
                bg: 'sunburst:red', epTag: 'EP. 01 • O CHEFE LADRÃO',
                chars: [{ ...RICARDO, x: 540, y: 1465, scale: 1.28, expr: 'smug', badge: 'MENTIRA!', badgeColor: '#EF4444', badgePill: true }]
              }
            },
            {
              share: 0.46, text: 'O problema? Só eu enxergo.', sfx: 'pop',
              visual: {
                bg: 'breakroom', epTag: 'EP. 01 • O CHEFE LADRÃO',
                chars: [{ ...LUCAS, x: 540, y: 1465, scale: 1.24, expr: 'sweat', badge: 'SÓ EU VEJO', badgeColor: '#FDE047', badgePill: true }]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'No mesmo dia, meu gerente Ricardo abriu o projeto que eu fiz de madrugada.',
          subs: [
            {
              share: 1.0, text: 'Gerente abriu meu projeto!', sfx: 'whoosh',
              visual: {
                bg: 'boardroom', roleTag: 'GERENTE RICARDO', epTag: 'EP. 01 • O CHEFE LADRÃO',
                chars: [
                  { ...RICARDO, x: 340, y: 1455, scale: 1.14, expr: 'smug', pose: 'point' },
                  { ...LUCAS,   x: 750, y: 1460, scale: 1.10, expr: 'shock' }
                ]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'boss', rate: 1.14, padAfter: 0.08,
          text: 'Diretor, fiz essa planilha sozinho! Mereço a promoção e o bônus de quinze mil!',
          subs: [
            {
              share: 1.0, text: '“Fiz sozinho! Mereço R$ 15 mil!”', sfx: 'slam',
              visual: {
                bg: 'sunburst:red', cam: 'shake', epTag: 'EP. 01 • O CHEFE LADRÃO',
                chars: [{ ...RICARDO, x: 540, y: 1465, scale: 1.30, expr: 'smug', pose: 'hands_up', talking: true, badge: 'ROUBOU DO LUCAS!', badgeColor: '#EF4444', badgePill: true }]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Na testa dele piscava em vermelho: roubou do Lucas. E o diretor já ia assinar.',
          subs: [
            {
              share: 1.0, text: 'O diretor já ia assinar!', sfx: 'pop',
              visual: {
                bg: 'boardroom', epTag: 'EP. 01 • O CHEFE LADRÃO',
                chars: [
                  { ...HENRIQUE, x: 340, y: 1455, scale: 1.14, expr: 'happy', badge: 'DIRETOR', badgeColor: '#FDE047', badgePill: true },
                  { ...RICARDO,  x: 745, y: 1455, scale: 1.14, expr: 'stars', badge: 'MENTIRA 100%', badgeColor: '#EF4444', badgePill: true }
                ]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Não podia gritar. Então sorri calmo e fiz uma única pergunta na sala.',
          subs: [
            {
              share: 1.0, text: 'Fiz uma única pergunta na sala.', sfx: 'ding',
              visual: {
                bg: 'boardroom', cam: 'zoomIn', epTag: 'EP. 01 • O CHEFE LADRÃO',
                chars: [{ ...LUCAS, x: 540, y: 1465, scale: 1.28, expr: 'smug', pose: 'point', badge: 'IDEIA GENIAL', badgeColor: '#4ADE80', badgePill: true }]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.15, padAfter: 0.52, // PAUSA DRAMÁTICA ANTES DA VIRADA!
          text: 'Chefe... qual é a senha do arquivo que você criou ontem?',
          subs: [
            {
              share: 1.0, text: '“Qual é a senha do arquivo?”', sfx: 'thud',
              visual: {
                bg: 'sunburst:dark:stars', cam: 'shake', epTag: 'EP. 01 • O CHEFE LADRÃO',
                chars: [{ ...RICARDO, x: 540, y: 1465, scale: 1.30, expr: 'sweat', pose: 'hands_up', badge: 'NÃO FAÇO IDEIA!', badgeColor: '#EF4444', badgePill: true }]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.08,
          text: 'Ricardo travou. Errou a senha três vezes. Eu abri de primeira com meu histórico.',
          subs: [
            {
              share: 0.48, text: 'Errou a senha 3 vezes!', sfx: 'slam',
              visual: {
                bg: 'sunburst:red', cam: 'shake', epTag: 'EP. 01 • O CHEFE LADRÃO',
                lieDetectorProp: { mode: 'password_fail' }
              }
            },
            {
              share: 0.52, text: 'Abri de primeira com o histórico!', sfx: 'tada',
              visual: {
                bg: 'sunburst:green:money', epTag: 'EP. 01 • O CHEFE LADRÃO',
                lieDetectorProp: { mode: 'history_proof' }, confetti: true
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.14,
          text: 'Ricardo saiu de caixa na mão. Eu fui promovido. Mas quando o diretor me abraçou...',
          subs: [
            {
              share: 0.48, text: 'Ricardo saiu demitido!', sfx: 'stamp',
              visual: {
                bg: 'lobby', elevOpen: true, epTag: 'EP. 01 • O CHEFE LADRÃO',
                stamp: { text: 'DEMITIDO!', color: '#DC2626', y: 580 },
                chars: [{ ...RICARDO, x: 540, y: 1470, scale: 1.22, expr: 'sad', pose: 'hold_box' }]
              }
            },
            {
              share: 0.52, text: 'Mas quando o diretor me abraçou...', sfx: 'boom',
              visual: {
                bg: 'boardroom', cam: 'zoomIn', epTag: 'ANDAR 1 / 8',
                chars: [
                  { ...HENRIQUE, x: 340, y: 1455, scale: 1.14, expr: 'happy', badge: 'ESCONDE ALGO!', badgeColor: '#EF4444', badgePill: true },
                  { ...LUCAS,    x: 745, y: 1455, scale: 1.14, expr: 'shock', badge: 'PROMOVIDO!',    badgeColor: '#4ADE80', badgePill: true }
                ]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.35,
          text: 'A testa dele acendeu em vermelho! Comenta pro episódio dois: A, chefe do RH... ou B, segredo do diretor!',
          subs: [
            {
              share: 1.0, text: 'Comenta A ou B pro Ep. 02!', sfx: 'chime',
              visual: {
                bg: 'lobby', epTag: 'VOTE NO EP. 02',
                choiceCards: {
                  title: 'VOCÊ ESCOLHE O EP. 02!',
                  a: 'A CHEFE DO RH',
                  b: 'SEGREDO DO DIRETOR'
                },
                chars: [{ ...LUCAS, x: 540, y: 1525, scale: 1.12, expr: 'shock', pose: 'wave' }]
              }
            }
          ]
        }
      ]
    },
    {
      id: 'video_22_mentira_ep02_segredo_diretor',
      title: 'Mentira na Testa — Ep. 02 (Opção B): O Segredo do Diretor',
      charStyle: 'blocky',
      subStyle: 'blocky',
      pianoStartBlock: 4,
      cover: {
        bgTheme: 'dark',
        floatType: 'money',
        topBadge: { text: 'MENTIRA NA TESTA • EP. 02 (OPÇÃO B)', bg: '#EF4444', fg: '#FFFFFF' },
        line1: 'O SEGREDO NO COFRE',
        line2: 'DO DIRETOR!',
        line2Color: '#FDE047',
        prop: 'lie_vault',
        bottomPill: { text: 'OPÇÃO B VENCEU • PLOT TWIST NO RH!', bg: '#DC2626', fg: '#FFFFFF', border: '#FDE047' },
        chars: [
          { ...LUCAS,    expr: 'shock', pose: 'point', badge: 'INOCENTE?!',  badgeColor: '#4ADE80', badgePill: true },
          { ...HENRIQUE, expr: 'sweat', pose: 'idle',  badge: 'ESCONDE ALGO!', badgeColor: '#EF4444', badgePill: true }
        ]
      },
      segments: [
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Depois de um choque na cafeteira, passei a ver mentiras brilhando na testa. No último episódio, derrubei meu chefe ladrão... mas a testa do Diretor acendeu em vermelho.',
          subs: [
            {
              share: 0.48, text: 'Enredo: Choque na cafeteira → vê mentiras na testa!', sfx: 'boom',
              visual: {
                bg: 'breakroom', cam: 'zoomIn', epTag: 'MENTIRA NA TESTA • EP. 02',
                chars: [{ ...LUCAS, x: 540, y: 1470, scale: 1.24, expr: 'shock', pose: 'hands_up', badge: 'VÊ MENTIRAS ⚡', badgeColor: '#4ADE80', badgePill: true }]
              }
            },
            {
              share: 0.52, text: 'Recap Ep. 01: A testa do Diretor acendeu em vermelho!', sfx: 'slam',
              visual: {
                bg: 'boardroom', cam: 'shake', epTag: 'RESUMO • EP. 01',
                chars: [
                  { ...HENRIQUE, x: 340, y: 1455, scale: 1.14, expr: 'happy', badge: 'ESCONDE ALGO!', badgeColor: '#EF4444', badgePill: true },
                  { ...LUCAS,    x: 745, y: 1455, scale: 1.14, expr: 'shock', badge: 'PROMOVIDO!',    badgeColor: '#4ADE80', badgePill: true }
                ]
              }
            }
          ]
        },
        {
          block: 1, speaker: 'narrator', rate: 1.15, padAfter: 0.14,
          text: 'E vocês escolheram a opção B: o segredo do Diretor!',
          subs: [
            {
              share: 1.0, text: 'VOCÊS ESCOLHERAM: OPÇÃO B — SEGREDO DO DIRETOR!', sfx: 'tada',
              visual: {
                bg: 'vault', epTag: 'OPÇÃO B VENCEU!',
                voteWinner: {
                  badge: 'RESULTADO DA VOTAÇÃO • EP. 01',
                  key: 'B',
                  keyBg: '#DC2626',
                  subtitle: 'VOCÊS ESCOLHERAM:',
                  choice: 'SEGREDO DO DIRETOR!'
                },
                chars: [{ ...LUCAS, fromX: 340, toX: 540, y: 1525, scale: 1.14, expr: 'shock', pose: 'walk' }]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'À noite, segui o Diretor Henrique até o cofre do segundo andar. Achei que ele estava roubando a firma.',
          subs: [
            {
              share: 1.0, text: 'Segui o Diretor até o cofre do 2º andar!', sfx: 'whoosh',
              visual: {
                bg: 'vault', roleTag: 'COFRE • ANDAR 2', epTag: 'ANDAR 2 / 8',
                chars: [
                  { ...HENRIQUE, x: 340, y: 1460, scale: 1.14, expr: 'sweat', pose: 'idle', badge: 'NÃO CONTA PRO LUCAS!', badgeColor: '#EF4444', badgePill: true },
                  { ...LUCAS,    x: 750, y: 1465, scale: 1.10, expr: 'shock', pose: 'point' }
                ]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'elder', rate: 1.12, padAfter: 0.08,
          text: 'Lucas, vai embora agora! Tudo aqui na empresa está sob controle!',
          subs: [
            {
              share: 1.0, text: '“Vai embora! Está tudo sob controle!”', sfx: 'slam',
              visual: {
                bg: 'sunburst:red', cam: 'shake', epTag: 'EP. 02 • O SEGREDO',
                chars: [{ ...HENRIQUE, x: 540, y: 1465, scale: 1.28, expr: 'sweat', pose: 'hands_up', talking: true, badge: 'VÃO TE DEMITIR HOJE!', badgeColor: '#EF4444', badgePill: true }]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Gelei na hora! Na testa dele piscava: vão te demitir hoje. Ele não era o vilão!',
          subs: [
            {
              share: 0.48, text: 'Ele não era o vilão!', sfx: 'boom',
              visual: {
                bg: 'vault', cam: 'zoomIn', epTag: 'VIRADA NO COFRE',
                chars: [{ ...LUCAS, x: 540, y: 1465, scale: 1.28, expr: 'shock', pose: 'hands_up', badge: 'ELE TÁ ME PROTEGENDO!', badgeColor: '#FDE047', badgePill: true }]
              }
            },
            {
              share: 0.52, text: 'Pasta secreta dentro do cofre!', sfx: 'stamp',
              visual: {
                bg: 'sunburst:dark:stars', cam: 'shake', epTag: 'DOSSIÊ SECRETO',
                lieDetectorProp: { mode: 'vault_dossier' }
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.15, padAfter: 0.45, // PAUSA DRAMÁTICA ANTES DA VIRADA!
          text: 'No cofre havia uma pasta escondida: a Chefe do RH armou tudo pra culpar o Diretor e sumir com dois milhões.',
          subs: [
            {
              share: 1.0, text: 'A Chefe do RH armou tudo por R$ 2 milhões!', sfx: 'thud',
              visual: {
                bg: 'vault', epTag: 'A VERDADEIRA VILÃ',
                chars: [
                  { ...PATRICIA, x: 340, y: 1460, scale: 1.16, expr: 'smug', pose: 'point', badge: 'DESVIOU R$ 2M!', badgeColor: '#EF4444', badgePill: true },
                  { ...HENRIQUE, x: 745, y: 1460, scale: 1.14, expr: 'sad',  pose: 'idle',  badge: 'INOCENTE ✓',    badgeColor: '#4ADE80', badgePill: true }
                ]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.10,
          text: 'Entreguei a prova pro Diretor e fechamos um pacto em silêncio. Mas bem nessa hora, a porta do elevador abriu...',
          subs: [
            {
              share: 0.52, text: 'Pacto fechado em silêncio!', sfx: 'tada',
              visual: {
                bg: 'sunburst:green:money', epTag: 'ALIANÇA SECRETA',
                lieDetectorProp: { mode: 'pact_proof' }, confetti: true
              }
            },
            {
              share: 0.48, text: 'A porta do elevador abriu...', sfx: 'boom',
              visual: {
                bg: 'lobby', elevOpen: true, cam: 'zoomIn', epTag: 'ANDAR 2 / 8',
                chars: [
                  { ...PATRICIA, x: 540, y: 1465, scale: 1.24, expr: 'smug', pose: 'point', badge: 'EU SEI DO SEU PODER!', badgeColor: '#EF4444', badgePill: true }
                ]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'female', rate: 1.10, padAfter: 0.12,
          text: 'Belo truque, estagiário... mas eu também tomei aquele choque!',
          subs: [
            {
              share: 1.0, text: '“Eu também tomei aquele choque!”', sfx: 'slam',
              visual: {
                bg: 'sunburst:red', cam: 'shake', epTag: 'PLOT TWIST!',
                chars: [{ ...PATRICIA, x: 540, y: 1475, scale: 1.32, expr: 'smug', pose: 'point', talking: true, badge: 'TAMBÉM VÊ MENTIRAS ⚡', badgeColor: '#EF4444', badgePill: true }]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.30,
          text: 'Você escolhe o episódio três: comenta A, enfrentar a Patrícia... ou B, subir pro terceiro andar!',
          subs: [
            {
              share: 1.0, text: 'Comenta A ou B pro Ep. 03!', sfx: 'chime',
              visual: {
                bg: 'vault', epTag: 'VOTE NO EP. 03',
                choiceCards: {
                  title: 'VOCÊ ESCOLHE O EP. 03!',
                  a: 'ENFRENTAR A PATRÍCIA',
                  b: 'SUBIR PRO 3º ANDAR'
                },
                chars: [
                  { ...LUCAS,    x: 340, y: 1525, scale: 1.08, expr: 'shock', pose: 'hands_up' },
                  { ...HENRIQUE, x: 740, y: 1525, scale: 1.08, expr: 'sweat', pose: 'idle' }
                ]
              }
            }
          ]
        }
      ]
    }
  ]
};
