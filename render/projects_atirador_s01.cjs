// ============================================================================
// SÉRIE ORIGINAL #3: ATIRADOR NO RPG — TEMPORADA 1, EPISÓDIO 01 ("A CLASSE PROIBIDA")
// Estilo: 3D Voxel-Anime RPG/FPS ('voxel_rpg', Three.js WebGL2) | <= 59.8s com Outro!
// ============================================================================

const RIAN = {
  skin: '#F4C7A1', hair: '#2B1F1B', tunic: '#EA580C', accent: '#F8FAFC', pants: '#1E293B',
  eyeColor: '#22C55E', eyeDark: '#14532D', headband: '#DC2626'
};
const RIAN_POWER = {
  ...RIAN, eyeColor: '#38BDF8', eyeDark: '#0284C7', expr: 'power_glow', weapon: 'rifle'
};
const FIRE_FRIEND = {
  skin: '#EAC098', hair: '#7C2D12', tunic: '#B91C1C', accent: '#FACC15', pants: '#292524',
  eyeColor: '#F97316', eyeDark: '#9A3412'
};
const LIRA_ICE = {
  skin: '#FBE0CE', hair: '#1E1B2E', tunic: '#E0F2FE', accent: '#38BDF8', pants: '#1E3A8A',
  eyeColor: '#38BDF8', eyeDark: '#1D4ED8', crown: true, blush: true
};
const ARTHUR = {
  skin: '#EBC09A', hair: '#3B2314', tunic: '#1D4ED8', accent: '#FACC15', pants: '#0F172A',
  eyeColor: '#3B82F6', eyeDark: '#1E3A8A', cape: '#DC2626', crown: true, weapon: 'sword'
};
const GUILD2 = {
  skin: '#D9A077', hair: '#1F2937', tunic: '#475569', accent: '#CBD5E1', pants: '#1E293B',
  eyeColor: '#F59E0B', eyeDark: '#92400E'
};

module.exports = {
  PROJECTS: [
    {
      id: 'video_20_atirador_ep01_classe_proibida',
      title: 'Atirador no RPG — Ep. 01: A Classe Proibida',
      charStyle: 'voxel_rpg',
      epicStartBlock: 3,
      cover: {
        topBadge: { text: 'ATIRADOR NO RPG • TEMP. 1 EP. 01', bg: '#38BDF8', fg: '#0F172A' },
        line1: 'DESPERTOU UM RIFLE',
        line2: 'NO MUNDO DE MAGIA!',
        line2Color: '#FDE047',
        bottomPill: { text: 'CLASSE PROIBIDA • RANK SSS!', bg: '#DC2626', fg: '#FFFFFF', border: '#FDE047' },
        scene3D: {
          world: 'voxel_dungeon',
          cam: { from: [0.0, 1.95, 6.15], to: [0.0, 1.95, 6.15], lookFrom: [0.0, 1.55, -0.5], lookTo: [0.0, 1.55, -0.5], fov: 50 },
          chars: [{ ...RIAN_POWER, x: -0.84, z: 1.05, rotY: 0.36, pose: 'aim_rifle', scale: 1.12 }],
          boss: { x: 0.05, z: -4.2, rotY: 0 },
          status3D: {
            x: 0.84, y: 1.48, z: 0.75, rotY: -0.24, w: 1.38, h: 1.68,
            header: 'STATUS',
            rows: [
              { label: 'CLASSE:', value: 'ATIRADOR FPS', color: '#38BDF8', glow: true },
              { label: 'DANO:', value: 'CRÍTICO x999', color: '#EF4444', glow: true }
            ],
            rankLabel: 'NÍVEL REAL', rank: 'SSS', rankColor: '#FACC15'
          }
        }
      },
      segments: [
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'No dia da bênção, meu amigo ganhou fogo nível A... e a filha do líder ganhou gelo nível S.',
          subs: [
            {
              share: 0.50, text: 'Meu amigo ganhou fogo nível A!', sfx: 'whoosh',
              visual: {
                world: 'voxel_plaza', epTag: 'ATIRADOR NO RPG • EP. 01',
                cam: { from: [2.2, 2.2, 4.8], to: [1.1, 1.9, 3.2], lookFrom: [0, 1.5, -1.0], lookTo: [0, 1.6, -1.0], shake: true, shakeAmp: 0.08 },
                pillars: [{ color: '#F97316', x: 0, z: -1.0 }],
                chars: [
                  { ...FIRE_FRIEND, x: 0, z: -1.0, rotY: 0.1, pose: 'cast_up', expr: 'happy', weapon: 'fire_orb' },
                  { ...RIAN, x: -1.7, z: 0.8, rotY: 0.55, pose: 'idle', expr: 'shock' }
                ]
              }
            },
            {
              share: 0.50, text: 'E a filha do líder ganhou gelo nível S!', sfx: 'chime',
              visual: {
                world: 'voxel_plaza', epTag: 'ATIRADOR NO RPG • EP. 01',
                cam: { from: [-2.0, 2.0, 4.2], to: [-0.9, 1.8, 3.0], lookFrom: [0, 1.5, -1.0], lookTo: [0, 1.6, -1.0] },
                pillars: [{ color: '#38BDF8', x: 0, z: -1.0 }],
                chars: [
                  { ...LIRA_ICE, x: 0, z: -1.0, rotY: -0.1, pose: 'cast_up', expr: 'happy' },
                  { ...RIAN, x: 1.65, z: 0.9, rotY: -0.55, pose: 'idle', expr: 'neutral' }
                ]
              }
            }
          ]
        },
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Na minha vez, o pilar falhou. Caiu só um ferro estranho na minha mão.',
          subs: [
            {
              share: 0.48, text: 'O pilar falhou!', sfx: 'thud',
              visual: {
                world: 'voxel_plaza', epTag: 'EP. 01 • A CLASSE PROIBIDA',
                cam: { from: [0.5, 1.7, 3.6], to: [0.2, 1.55, 2.4], lookFrom: [0, 1.35, -0.8], lookTo: [0, 1.35, -0.8] },
                pillars: [{ color: '#94A3B8', x: 0, z: -0.8 }],
                chars: [{ ...RIAN, x: 0, z: -0.8, rotY: 0.15, pose: 'shock_hands', expr: 'shock', weapon: 'rifle' }]
              }
            },
            {
              share: 0.52, text: 'Status travado no Nível E...', sfx: 'slam',
              visual: {
                world: 'voxel_plaza', epTag: 'EP. 01 • A CLASSE PROIBIDA',
                cam: { from: [-0.6, 2.4, 3.3], to: [0.3, 1.95, 2.25], lookFrom: [0.2, 2.3, -0.4], lookTo: [0.35, 1.85, -0.4] },
                chars: [{ ...RIAN, x: -0.95, z: -0.6, rotY: 0.45, pose: 'sad_down', expr: 'sad', weapon: 'rifle' }],
                status3D: {
                  x: 0.45, y: 2.15, z: -0.4, rotY: -0.18, w: 1.85, h: 2.25,
                  header: 'STATUS',
                  rows: [
                    { label: 'CLASSE:', value: '??? (ERRO)', color: '#94A3B8' },
                    { label: 'ARMA:', value: 'FERRO ESTRANHO', color: '#E2E8F0' }
                  ],
                  rankLabel: 'NÍVEL', rank: 'E', rankColor: '#94A3B8'
                }
              }
            }
          ]
        },
        {
          block: 2, speaker: 'boss', rate: 1.14, padAfter: 0.08,
          text: 'Nível E?! Isso nem tem espada! Vai lá pra dungeon jogar pedra no chefe!',
          subs: [
            {
              share: 1.0, text: '“Nível E?! Vai pra dungeon!”', sfx: 'slam',
              visual: {
                world: 'voxel_plaza', epTag: 'EP. 01 • A CLASSE PROIBIDA',
                cam: { from: [-1.4, 1.65, 3.2], to: [-0.9, 1.72, 2.35], lookFrom: [0.4, 1.45, -0.5], lookTo: [0.5, 1.5, -0.5], shake: true, shakeAmp: 0.07 },
                chars: [
                  { ...ARTHUR, x: 0.45, z: -0.5, rotY: -0.45, pose: 'sword_raise', expr: 'smug' },
                  { ...GUILD2, x: 1.45, z: -0.9, rotY: -0.65, pose: 'laugh', expr: 'happy' },
                  { ...RIAN,   x: -0.95, z: 0.7, rotY: 0.75, pose: 'sad_down', expr: 'sad', weapon: 'rifle' }
                ]
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Eles me trancaram lá dentro. No fundo escuro, um Golem nível cinquenta acordou.',
          subs: [
            {
              share: 0.46, text: 'Trancado na Dungeon Proibida...', sfx: 'whoosh',
              visual: {
                world: 'voxel_dungeon', epTag: 'DUNGEON PROIBIDA',
                cam: { from: [0.8, 1.75, 4.2], to: [0.4, 1.55, 2.5], lookFrom: [0, 1.35, -2.5], lookTo: [0, 1.45, -3.5] },
                chars: [{ ...RIAN, x: 0, fromZ: 2.2, toZ: 0.6, rotY: Math.PI, pose: 'walk', expr: 'shock', weapon: 'rifle' }]
              }
            },
            {
              share: 0.54, text: 'Um Golem Nível 50 acordou!', sfx: 'boss_stomp',
              visual: {
                world: 'voxel_dungeon', epTag: 'BOSS • NÍVEL 50',
                cam: { from: [0.4, 1.2, 1.2], to: [-0.2, 2.3, 0.2], lookFrom: [0, 2.0, -5.5], lookTo: [0, 3.2, -5.5], shake: true, shakeAmp: 0.18 },
                boss: { x: 0, z: -5.5, rotY: 0 },
                chars: [{ ...RIAN, x: -0.9, z: 1.0, rotY: Math.PI - 0.15, pose: 'shock_hands', expr: 'shock', weapon: 'rifle' }]
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.18, padAfter: 0.10,
          text: 'Achei que ia morrer. Ergui aquele ferro... e o meu status quebrou o selo.',
          subs: [
            {
              share: 0.46, text: 'Ergui o ferro com as duas mãos!', sfx: 'lock_beep',
              visual: {
                world: 'voxel_dungeon', epTag: 'SELO QUEBRADO!',
                cam: { from: [-1.4, 1.65, 2.6], to: [-0.75, 1.65, 1.9], lookFrom: [0, 1.55, 0.2], lookTo: [0, 1.55, 0.2] },
                pillars: [{ color: '#38BDF8', x: 0, z: 0.2 }],
                chars: [{ ...RIAN_POWER, x: 0, z: 0.2, rotY: -0.25, pose: 'aim_rifle' }]
              }
            },
            {
              share: 0.54, text: 'CLASSE PROIBIDA: ATIRADOR SSS!', sfx: 'tada',
              visual: {
                world: 'voxel_dungeon', epTag: 'RANK SSS DESPERTADO',
                cam: { from: [-0.35, 2.55, 4.15], to: [0.0, 2.15, 3.55], lookFrom: [0, 2.35, -0.4], lookTo: [0, 2.15, -0.4], shake: true, shakeAmp: 0.06 },
                status3D: {
                  x: 0, y: 2.25, z: -0.4, rotY: 0, w: 1.92, h: 2.35,
                  header: 'STATUS DESBLOQUEADO',
                  rows: [
                    { label: 'CLASSE PROIBIDA:', value: 'ATIRADOR FPS', color: '#38BDF8', glow: true },
                    { label: 'HABILIDADE:', value: 'HEADSHOT x999', color: '#EF4444', glow: true }
                  ],
                  rankLabel: 'NÍVEL REAL', rank: 'SSS', rankColor: '#FACC15'
                }
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.15, padAfter: 0.42, // PAUSA DRAMÁTICA ANTES DO DISPARO!
          text: 'Uma mira vermelha travou na testa dele. Crítico novecentos e noventa e nove.',
          subs: [
            {
              share: 1.0, text: 'MIRA TRAVADA • CRÍTICO x999!', sfx: 'lock_beep',
              visual: {
                world: 'voxel_dungeon', epTag: 'MODO FPS • ATIVO',
                cam: { from: [0, 2.6, 0.6], to: [0, 3.25, -2.0], lookFrom: [0, 3.45, -5.5], lookTo: [0, 3.55, -5.5], fov: 40 },
                boss: { x: 0, z: -5.5, rotY: 0 },
                fpsScope: { ammoText: 'MUNIÇÃO: 6 / 6  •  RANK SSS' }
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Apertei o gatilho uma vez. O chefe nível cinquenta virou pó em um segundo.',
          subs: [
            {
              share: 1.0, text: 'UM TIRO. CHEFE PULVERIZADO!', sfx: 'plasma_shot',
              visual: {
                world: 'voxel_dungeon', epTag: 'HEADSHOT • ONE HIT!',
                cam: { from: [2.2, 2.3, 2.4], to: [2.8, 2.8, 3.6], lookFrom: [0, 2.4, -4.6], lookTo: [0, 2.2, -5.5], shake: true, shakeAt: 0.16, shakeAmp: 0.28 },
                chars: [{ ...RIAN_POWER, x: 0.0, z: 1.8, rotY: Math.PI, pose: 'aim_rifle' }],
                boss: { x: 0, z: -5.5, rotY: 0, shatterAt: 0.18 },
                plasmaShot: { x: 0.15, y: 2.15, z: -1.8, pitch: 0.24, fireAt: 0.14 },
                flashAt: 0.16
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.10,
          text: 'A luz rasgou o céu da cidade... e no meu status restavam só cinco balas.',
          subs: [
            {
              share: 0.52, text: 'O disparo rasgou o céu inteiro!', sfx: 'whoosh',
              visual: {
                world: 'voxel_sky_beam', epTag: 'A CIDADE INTEIRA VIU',
                cam: { from: [1.6, 1.7, 3.8], to: [0.6, 2.8, 4.5], lookFrom: [0, 2.8, -8], lookTo: [0, 8.5, -14] },
                chars: [
                  { ...ARTHUR,   x: -1.0, z: 0.6, rotY: Math.PI + 0.25, pose: 'shock_hands', expr: 'shock' },
                  { ...LIRA_ICE, x:  1.1, z: 0.8, rotY: Math.PI - 0.25, pose: 'idle', expr: 'shock' }
                ]
              }
            },
            {
              share: 0.48, text: 'Restam apenas 5 balas...', sfx: 'boom',
              visual: {
                world: 'voxel_dungeon', epTag: 'MUNIÇÃO: 5 / 6',
                // EXTREME ANIME EYE CLOSE-UP (EXACT SIGNATURE OF UPLOADED REFERENCE VIDEOS!)
                cam: { from: [0, 1.72, 1.25], to: [0, 1.71, 0.82], lookFrom: [0, 1.71, 0], lookTo: [0, 1.71, 0], fov: 36 },
                chars: [{ ...RIAN_POWER, x: 0, z: 0, rotY: 0, pose: 'idle' }]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.25,
          text: 'Você decide o episódio dois: comenta A, voltar pra guilda... ou B, caçar o dragão!',
          subs: [
            {
              share: 1.0, text: 'Comenta A ou B pro Ep. 02!', sfx: 'chime',
              visual: {
                world: 'voxel_sky_beam', epTag: 'VOTE NO EP. 02',
                cam: { from: [0, 2.1, 4.2], to: [0, 2.2, 3.8], lookFrom: [0, 1.55, 0], lookTo: [0, 1.65, 0] },
                chars: [{ ...RIAN_POWER, x: 0, z: 0.2, rotY: 0.15, pose: 'aim_rifle' }],
                choiceCards: {
                  title: 'VOCÊ ESCOLHE O EP. 02!',
                  a: 'VOLTAR PRA GUILDA',
                  b: 'CAÇAR O DRAGÃO'
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'video_21_atirador_ep02_cacar_dragao',
      title: 'Atirador no RPG — Ep. 02 (Opção B): O Dragão Carmesim',
      charStyle: 'voxel_rpg',
      epicStartBlock: 3,
      cover: {
        topBadge: { text: 'ATIRADOR NO RPG • EP. 02 (OPÇÃO B)', bg: '#F97316', fg: '#0F172A' },
        line1: 'CAÇANDO O DRAGÃO',
        line2: 'COM 1 ÚNICO TIRO!',
        line2Color: '#FDE047',
        bottomPill: { text: 'OPÇÃO B VENCEU • DRAGÃO NV. 99!', bg: '#DC2626', fg: '#FFFFFF', border: '#FDE047' },
        scene3D: {
          world: 'voxel_volcano',
          cam: { from: [0.0, 1.95, 6.15], to: [0.0, 1.95, 6.15], lookFrom: [0.0, 1.65, -0.8], lookTo: [0.0, 1.65, -0.8], fov: 50 },
          chars: [{ ...RIAN_POWER, x: -0.90, z: 1.15, rotY: 0.36, pose: 'aim_rifle', scale: 1.12 }],
          dragon: { x: 0.0, y: -0.45, z: -5.4, rotY: 0, openMouth: true, headPitch: 0.22, scale: 0.86 },
          status3D: {
            x: 0.90, y: 1.48, z: 0.78, rotY: -0.24, w: 1.38, h: 1.68,
            header: 'STATUS',
            rows: [
              { label: 'ALVO:', value: 'DRAGÃO NV. 99', color: '#EF4444', glow: true },
              { label: 'DROP:', value: 'BALA DE FOGO', color: '#FACC15', glow: true }
            ],
            rankLabel: 'CHEFE RANK', rank: 'SS', rankColor: '#F97316'
          }
        }
      },
      segments: [
        {
          block: 1, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Num mundo de espada e magia, despertei a classe proibida de Atirador FPS. No último episódio, pulverizei o Golem nível cinquenta em um tiro... e sobraram cinco balas.',
          subs: [
            {
              share: 0.48, text: 'Enredo: A Classe Proibida no mundo de magia!', sfx: 'whoosh',
              visual: {
                world: 'voxel_plaza', epTag: 'ATIRADOR NO RPG • EP. 02',
                cam: { from: [-1.8, 1.85, 3.6], to: [-0.85, 1.72, 2.55], lookFrom: [0, 1.55, 0], lookTo: [0, 1.55, 0] },
                pillars: [{ color: '#38BDF8', x: 0, z: 0 }],
                chars: [{ ...RIAN_POWER, x: 0, z: 0, rotY: -0.22, pose: 'aim_rifle' }]
              }
            },
            {
              share: 0.52, text: 'Recap Ep. 01: Golem Nv. 50 pulverizado, 5 balas!', sfx: 'slam',
              visual: {
                world: 'voxel_dungeon', epTag: 'RESUMO • EP. 01',
                cam: { from: [0.0, 2.05, 5.45], to: [0.0, 1.98, 4.75], lookFrom: [0, 1.72, 0.2], lookTo: [0, 1.72, 0.2], fov: 50, shake: true, shakeAmp: 0.06 },
                chars: [{ ...RIAN_POWER, x: -0.78, z: 0.58, rotY: 0.38, pose: 'aim_rifle' }],
                boss: { x: 0.2, z: -5.8, rotY: 0, shatterAt: 0.0 },
                status3D: {
                  x: 0.68, y: 1.72, z: 0.35, rotY: -0.20, w: 1.30, h: 1.64,
                  header: 'RESUMO EP. 01',
                  rows: [
                    { label: 'BOSS:', value: 'GOLEM ELIMINADO', color: '#22C55E', glow: true },
                    { label: 'MUNIÇÃO:', value: '5 / 6 BALAS', color: '#FACC15', glow: true }
                  ],
                  rankLabel: 'CLASSE', rank: 'SSS', rankColor: '#38BDF8'
                }
              }
            }
          ]
        },
        {
          block: 1, speaker: 'narrator', rate: 1.15, padAfter: 0.14,
          text: 'E vocês escolheram a opção B: caçar o Dragão!',
          subs: [
            {
              share: 1.0, text: 'VOCÊS ESCOLHERAM: OPÇÃO B — CAÇAR O DRAGÃO!', sfx: 'tada',
              visual: {
                world: 'voxel_volcano', epTag: 'OPÇÃO B VENCEU!',
                cam: { from: [0.65, 2.05, 5.25], to: [0.20, 1.90, 3.85], lookFrom: [0, 1.50, -1.8], lookTo: [0, 1.55, -3.2], fov: 50 },
                chars: [{ ...RIAN_POWER, x: 0, fromZ: 1.9, toZ: 0.35, rotY: Math.PI, pose: 'walk' }],
                voteWinner: {
                  badge: 'RESULTADO DA VOTAÇÃO • EP. 01',
                  key: 'B',
                  keyBg: '#DC2626',
                  subtitle: 'VOCÊS ESCOLHERAM:',
                  choice: 'CAÇAR O DRAGÃO!'
                }
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Subi a Montanha de Cinzas, onde cem heróis já caíram. Do céu vermelho, o Dragão Carmesim desceu cuspindo fogo.',
          subs: [
            {
              share: 0.50, text: 'A Montanha de Cinzas — o Dragão Carmesim desceu!', sfx: 'whoosh',
              visual: {
                world: 'voxel_volcano', epTag: 'MONTANHA DE CINZAS',
                cam: { from: [1.2, 1.55, 4.4], to: [0.45, 2.25, 3.1], lookFrom: [0, 3.8, -5.8], lookTo: [0, 3.0, -5.8], fov: 50, shake: true, shakeAmp: 0.14 },
                chars: [{ ...RIAN_POWER, x: -0.95, z: 1.85, rotY: Math.PI - 0.18, pose: 'aim_rifle' }],
                dragon: { x: 0, fromY: 3.2, toY: 0.15, z: -5.8, rotY: 0, hover: true, openMouth: false }
              }
            },
            {
              share: 0.50, text: 'O Dragão Carmesim cuspiu fogo!', sfx: 'dragon_roar',
              visual: {
                world: 'voxel_volcano', epTag: 'BOSS • RANK SS NV. 99',
                cam: { from: [-3.5, 2.85, 3.8], to: [-2.4, 2.95, 2.4], lookFrom: [0, 2.5, -3.8], lookTo: [0, 2.75, -4.4], fov: 52, shake: true, shakeAmp: 0.18 },
                chars: [{ ...RIAN_POWER, x: -0.85, z: 2.35, rotY: Math.PI - 0.22, pose: 'aim_rifle', expr: 'shock' }],
                dragon: { x: 0, y: 0.15, z: -5.8, rotY: 0, breathing: true, openMouth: true, flapSpeed: 6.8 }
              }
            }
          ]
        },
        {
          block: 2, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Mirei na testa dele... mas a mira acusou escama blindada. Dano zero por cento.',
          subs: [
            {
              share: 1.0, text: 'ESCAMA BLINDADA • DANO 0%!', sfx: 'ricochet',
              visual: {
                world: 'voxel_volcano', epTag: 'MIRA FPS • ALERTA',
                cam: { from: [0, 3.85, 3.1], to: [0, 4.10, 1.55], lookFrom: [0, 4.15, -3.5], lookTo: [0, 4.18, -3.5], fov: 44, shake: true, shakeAt: 0.34, shakeAmp: 0.12 },
                dragon: { x: 0, y: 0, z: -5.8, rotY: 0, openMouth: false, headPitch: 0.08 },
                fpsScope: {
                  blocked: true,
                  topWaitText: 'ESCANEANDO TESTA...',
                  topLockText: 'ESCAMA BLINDADA • DANO 0%',
                  ammoText: 'MUNIÇÃO: 5 / 6  •  BLOQUEADO'
                }
              }
            }
          ]
        },
        {
          block: 3, speaker: 'narrator', rate: 1.15, padAfter: 0.42, // PAUSA DRAMÁTICA ANTES DO DISPARO!
          text: 'Sem saída, esperei ele abrir a boca pra cuspir fogo. A mira travou no núcleo lá dentro: crítico novecentos e noventa e nove.',
          subs: [
            {
              share: 1.0, text: 'PONTO FRACO NA BOCA • CRÍTICO x999!', sfx: 'lock_beep',
              visual: {
                world: 'voxel_volcano', epTag: 'PONTO FRACO TRAVADO',
                cam: { from: [0, 3.55, 3.2], to: [0, 3.70, 1.45], lookFrom: [0, 3.72, -2.65], lookTo: [0, 3.72, -2.65], fov: 44 },
                dragon: { x: 0, y: 0, z: -5.8, rotY: 0, openMouth: true, headPitch: 0.05, flapSpeed: 4.2 },
                fpsScope: {
                  blocked: false,
                  topWaitText: 'BUSCANDO PONTO FRACO...',
                  topLockText: 'PONTO FRACO • CRÍTICO x999',
                  ammoText: 'MUNIÇÃO: 5 / 6  •  LOCKED'
                }
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Disparei mais uma bala. O Dragão nível noventa e nove explodiu em cristais!',
          subs: [
            {
              share: 1.0, text: 'DRAGÃO NV. 99 EXPLODIU EM CRISTAIS!', sfx: 'plasma_shot',
              visual: {
                world: 'voxel_volcano', epTag: 'CRÍTICO x999 • ONE HIT!',
                cam: { from: [2.3, 2.35, 2.6], to: [2.9, 2.95, 3.8], lookFrom: [0, 2.6, -4.6], lookTo: [0, 2.4, -5.6], shake: true, shakeAt: 0.16, shakeAmp: 0.30 },
                chars: [{ ...RIAN_POWER, x: 0.0, z: 2.0, rotY: Math.PI, pose: 'aim_rifle' }],
                dragon: { x: 0, y: 0, z: -5.8, rotY: 0, openMouth: true, shatterAt: 0.18 },
                plasmaShot: { x: 0.12, y: 2.55, z: -1.6, pitch: 0.28, fireAt: 0.14, color: 0x38BDF8 },
                flashAt: 0.16
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.18, padAfter: 0.08,
          text: 'Das cinzas, meu rifle absorveu uma bala de fogo. Mas atrás da rocha, a Maga de Gelo viu tudo!',
          subs: [
            {
              share: 0.52, text: 'NOVO DROP: Bala Elemental de Fogo!', sfx: 'chime',
              visual: {
                world: 'voxel_volcano', epTag: 'DROP • BALA DE FOGO',
                cam: { from: [0.0, 2.02, 5.50], to: [0.0, 1.95, 4.85], lookFrom: [0, 1.72, 0.35], lookTo: [0, 1.72, 0.35], fov: 50 },
                chars: [{ ...RIAN_POWER, x: -0.92, z: 0.72, rotY: 0.42, pose: 'aim_rifle' }],
                fireCrystal: { x: -0.14, y: 1.75, z: 1.05, scale: 0.65 },
                status3D: {
                  x: 0.76, y: 1.76, z: 0.35, rotY: -0.22, w: 1.30, h: 1.64,
                  header: 'NOVO DROP',
                  rows: [
                    { label: 'MUNIÇÃO:', value: '4 + 1 DE FOGO', color: '#F97316', glow: true },
                    { label: 'EFEITO:', value: 'EXPLOSÃO SOLAR', color: '#FACC15', glow: true }
                  ],
                  rankLabel: 'RARIDADE', rank: 'SS', rankColor: '#F97316'
                }
              }
            },
            {
              share: 0.48, text: 'Atrás da rocha, Lira viu tudo!', sfx: 'boom',
              visual: {
                world: 'voxel_volcano', epTag: 'TESTEMUNHA!',
                cam: { from: [0.65, 1.72, 2.30], to: [1.02, 1.68, 1.15], lookFrom: [1.45, 1.55, -1.25], lookTo: [1.40, 1.62, -1.25], shake: true, shakeAmp: 0.07 },
                chars: [{ ...LIRA_ICE, x: 1.38, z: -1.25, rotY: -0.22, pose: 'idle', expr: 'shock' }]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'female', rate: 1.10, padAfter: 0.10,
          text: 'Quem é você?! Essa arma não existe aqui!',
          subs: [
            {
              share: 1.0, text: '“Quem é você?! Essa arma não existe aqui!”', sfx: 'slam',
              visual: {
                world: 'voxel_volcano', epTag: 'LIRA DESCOBRIU!',
                // EXTREME ANIME EYE CLOSE-UP ON LIRA (unobstructed!)
                cam: { from: [1.14, 1.72, 0.35], to: [1.26, 1.71, -0.05], lookFrom: [1.38, 1.71, -1.25], lookTo: [1.38, 1.71, -1.25], fov: 38 },
                chars: [{ ...LIRA_ICE, x: 1.38, z: -1.25, rotY: -0.18, pose: 'idle', expr: 'shock' }]
              }
            }
          ]
        },
        {
          block: 4, speaker: 'narrator', rate: 1.16, padAfter: 0.25,
          text: 'Você escolhe o episódio três: comenta A, confiar na Lira... ou B, voltar pra guilda!',
          subs: [
            {
              share: 1.0, text: 'Comenta A ou B pro Ep. 03!', sfx: 'chime',
              visual: {
                world: 'voxel_volcano', epTag: 'VOTE NO EP. 03',
                cam: { from: [0, 2.05, 4.35], to: [0, 2.15, 3.85], lookFrom: [0, 1.55, 0], lookTo: [0, 1.62, 0] },
                chars: [
                  { ...RIAN_POWER, x: -0.58, z: 0.35, rotY: 0.24, pose: 'aim_rifle' },
                  { ...LIRA_ICE,   x:  0.85, z: -0.35, rotY: -0.45, pose: 'idle', expr: 'shock' }
                ],
                fireCrystal: { x: 0.12, y: 1.68, z: 0.72, scale: 0.85 },
                choiceCards: {
                  title: 'VOCÊ ESCOLHE O EP. 03!',
                  a: 'CONFIAR NA LIRA',
                  b: 'VOLTAR PRA GUILDA'
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
