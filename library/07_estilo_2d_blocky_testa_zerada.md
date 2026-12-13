# Módulo 07 — Análise Completa: Estilo 2D Vetorial Blocky ("Testa Zerada")

- **Vídeo de Referência:** `ssstik.io_1796745853387.mp4` (`media_1796745887292_5f7c5e74.mp4`)
- **Metadados Técnicos:** `576×1024` (`9:16`), `30 fps`, `112.7s` (`3381 frames`), AAC `44.1kHz` stereo | Mean **`-17.0 dB`** | Peak **`-1.7 dB`**
- **Arquétipo Visual:** **2D Flat/Vector Geometric Puppet Animation** (personagens modulares em retângulos arredondados com contorno uniforme escuro, cenários flat de alto contraste, painéis/HUD diegéticos, legendas coloridas por emoção e dublagem multi-voz).
- **Vantagem de Produção:** Estilo **100% reproduzível com fidelidade idêntica** diretamente em HTML5 Canvas / SVG / Remotion / After Effects (sem depender de assets 3D externos).

---

## 1. Composição dos Personagens (`CHAR-BLOCKY-2D`)

| Componente | Geometria & Proporção | Detalhes de Construção |
|---|---|---|
| **Cabeça** | Quadrado levemente vertical com cantos arredondados (`W : H ≈ 1 : 1.05`, `radius ≈ 18%`). Sem pescoço — encosta direto no topo do tronco. | Suporta **2 ângulos limpos**: Frontal simétrico e Perfil `90°` (1 olho lateral + nariz/boca de lado). |
| **Tronco** | Retângulo arredondado largo (`W ≈ 1.25 × Cabeça`, `H ≈ 1.25 × Cabeça`, `radius ≈ 14%`). | Roupas chapadas com detalhes geométricos simples: paletó com 2 fileiras de botões dourados, gravata vermelha, colar de pérolas (círculos brancos), gola em `V`. |
| **Braços** | Retângulos estreitos verticais com cantos arredondados presos na quina superior do tronco. | Ponta do braço termina num pequeno bloco da cor da pele (mão); gira no eixo do ombro e **estica horizontalmente** em ações de close (ex.: limpando a placa em `01:10`). |
| **Pernas** | Dois retângulos verticais colados lado a lado (`W ≈ 0.46 × Tronco` cada), com faixa escura na base formando o sapato. | Na caminhada, alternam rotação no quadril com leve elevação do corpo (estilo *paper-doll* 2D). |
| **Cabelos & Acessórios** | Camadas empilhadas sobre o topo/laterais da cabeça: coque no topo, franja reta vertical (chefe), mechas brancas laterais (Seu Arlindo), quepe com estrela dourada, óculos de aro redondo/quadrado. | Sistema de "skins": o mesmo molde geométrico gera dezenas de personagens instantaneamente mudando cor de pele, cabelo, óculos e roupa. |

---

## 2. Traçado, Sombreamento & Expressões (`LINE-BLOCKY-2D`)

- **Cor do Traço:** Chumbo-roxo muito escuro **`#2A2633` / `#231F20`** (mais suave e elegante que preto puro `#000000`).
- **Espessura (Monoline Uniforme):** `~3.5px–4.5px` em `576×1024` (equivale a **`7px–8px` em `1080×1920`**), com `lineJoin: round` e `lineCap: round`.
- **Sombreamento Interno (Flat 2-Tom):** Faixa discreta de sombra chapada (`rgba(0,0,0,0.12)` a `0.18`) na borda direita e inferior de cabeças, braços e pernas — cria sensação de volume limpo sem gradientes pesados.
- **Expressões Faciais:**
  - **Olhos grandes brancos redondos** com pupila preta centralizada (alta simpatia) + bochechas rosadas ovais sutis.
  - **Estados principais:** Sorriso caloroso (`^ ^` + boca aberta em `D`), surpresa (`O` aberto), desdém/cansaço (pálpebra horizontal cortando a metade superior), tensão/constrangimento (boca em ziguezague `~~~` + gota de suor azul), "ideia genial" (**estrelas amarelas dentro dos olhos** + lâmpadas pop-in em `00:48`), tristeza (sobrancelhas inclinadas `/ \` + olhar baixo).
  - **Lip-Sync Ativo:** Boca alterna 3–4 formas (fechada, oval média, aberta com língua/dentes) sincronizadas às sílabas nas falas dos personagens.

---

## 3. Painéis, Cards, Placas & HUD (`UI-PANELS-2D`)

| Elemento | Onde Aparece | Especificação Visual |
|---|---|---|
| **Painel de Título Hero** | `00:00.0–00:01.4` | Retângulo escuro arredondado translúcido (`rgba(26,30,42,0.78)`) no terço superior com título em 2 linhas (`TESTA` branco + `ZERADA` verde `#4ADE80`) + badge `R$ 0` flutuando no canto direito + estrelinhas `✦`. |
| **HUD da Testa (`R$ ...`)** | Todos os personagens | Valor em **verde neon `#3BE868` / `#4ADE80`** com contorno escuro grosso `#1F2937` flutuando fixo na testa (acompanha o *bob* da cabeça!). Em momentos de destaque, ganha brilho/círculo verde ao redor (`01:21`). |
| **Tag de Contexto (Topo Esq.)** | `00:07.0` (`CHEFE`) | Pill retangular azul-marinho `#262B3D` com texto amarelo `#FDE047` em caixa alta. |
| **Cards Circulares de Regra** | `00:09–00:11` | Discos brancos com borda escura contendo ícones flat (casa, baú, loteria) + selo verde `✓` ou proibido vermelho `⊘` entrando em *pop* elástico. |
| **Placa de Balcão & Toldo** | `PORTARIA` / `MONTE CARLO` | Placa mostarda-dourada `#D4B15B` com borda escura na portaria; toldo vinho `#8B1E2B` com fonte branca limpa na fachada. |
| **Carimbo Vermelho** | `00:54` (`UNANIMIDADE`) | Moldura retangular vermelha inclinada (`-8°`) com fundo branco translúcido e texto vermelho em caixa alta entrando com *slam/overshoot*. |
| **Documento Interativo** | `00:55–01:37` (`DEMISSÃO`) | Folha branca com título vermelho `DEMISSÃO` e linhas simuladas que **se rasga em duas metades** caindo com gravidade em `01:37`. |
| **Placa de Bronze Revelada** | `01:10–01:16` | Retângulo metálico dourado-bronze com 4 rebites nos cantos, coberto por camada cinza empoeirada + teia de aranha; limpa via **máscara *wipe* horizontal acompanhando o braço**, seguido de **varredura diagonal brilhante (*specular sweep*)** e raios dourados giratórios atrás! |
| **Balões de Fala & Memória** | `01:32`, `01:35`, `01:46` | Balão circular com ilustração completa da cobertura vazia dentro (pensamento) e balões brancos limpos (`BOM DIA!`, `VÔ!`). |

---

## 4. Fontes & Tipografia (`TYP-BLOCKY-2D`)

- **Família Base:** Sans-serif geométrica/arredondada **ExtraBold/Black** (equivalentes exatos: **`Fredoka`**, **`Nunito Black`**, **`Poppins ExtraBold`** ou **`Baloo 2 ExtraBold`**).
- **Legendas Dinâmicas (`SUB-BLOCKY`):**
  - **Posição:** Centro-inferior mais elevado (`Y ≈ 66%–72%`, deixando a área dos botões do TikTok/Reels totalmente livre).
  - **Ritmo:** 1 a 3 palavras por bloco, fonte arredondada ExtraBold com contorno preto grosso (`~14–16px` @ `1080p`) e sombra suave.
  - **Código de Cores Semântico (Diferencial de Retenção!):**
    - `#FFFFFF` (Branco): narração padrão
    - `#4ADE80` (Verde): dinheiro, salário, valores
    - `#FB923C` / `#FBBF24` (Laranja/Amarelo): nomes principais, objetos-chave, títulos (`Arlindo`, `porteiro`, `placa de bronze`)
    - `#F472B6` (Rosa/Coral): emoção, dinheiro/aluguel, momentos afetivos (`Zuleica`, `aluguel`, `graça`)
    - **Aspas duplas `“...”`** sempre que entra diálogo dublado de personagem!

---

## 5. Narração, Multi-Voz & Forma de Falar do `@doutornox` (`VO-DOUTORNOX`)

- **Mixagem:** Mean `-17.0 dB` | Peak `-1.7 dB` | Stereo `44.1 kHz`.
- **Timbre & Dicção (100% PT-BR Nativo):** Voz masculina jovem-adulta médio-grave, limpa, sem sotaque estrangeiro e sem exagero teatral — em produção local, **`pt-BR-AntonioNeural`** (`pitch: -2Hz`, `rate: 1.09–1.13`, **ZERO `atempo`**, EQ `180Hz +2.2dB` / `3200Hz +2.2dB`).
- **O Segredo da Forma de Falar — Crônica *Staccato*:**
  - **Tríades telegráficas (2 a 5 palavras por frase com ponto final seco):** *"Chamou o segurança. Expulsou o seu Bento. Colou a placa."* / *"Fez assembleia. Votaram. Unanimidade."* / *"Ele leu a carta. Sorriu. Tirou o quepe."*
  - **Comentários irônicos secos (*deadpan punch*):** Frases curtíssimas quebrando a expectativa (*"Já lê. E todo chefe usa franja."* / *"E o café? Continua dois reais no Pix."*).
  - **Mudança real de velocidade na virada:** Antes do flashback/revelação, **silêncio dramático de `0.85s–1.07s`** cortando a trilha urbana para **piano suave**, enquanto a voz desacelera para `rate: 1.00–1.02` em tom íntimo!
- **Elenco Multi-Voz (Contraste nos Diálogos):**
  1. **Narrador (`pt-BR-AntonioNeural`, `-2Hz`):** Claro, firme, ritmo staccato natural.
  2. **Antagonista/Chefe (`en-US-AndrewMultilingualNeural`, `+3Hz`, `1.15x`):** Mais seco e acelerado.
  3. **Personagem Sábio/Bilionário (`en-US-BrianMultilingualNeural`, `-6Hz`, `1.04x`):** Grave e calmo.
  4. **Personagem Feminina (`pt-BR-ThalitaMultilingualNeural`, `-3Hz`, `1.06x`):** Suave e expressiva.

---

## 6. Movimentos, Câmera 2D & Elementos de Cena (`ANIM-BLOCKY-2D`)

- **Câmera 2D:** *Zoom-in* suave (`1.0 → 1.35`) em revelações de rosto, *pan* vertical contínuo do térreo à cobertura (`00:14–00:16`, `01:17–01:19`, `01:48–01:50`) e *stagger* acendendo os 16 apartamentos com chaves douradas (`~80ms` entre andares).
- **Fundos & Elementos:**
  - Rua com prédios pastéis (lilás, creme, bege) + árvores redondas verdes + calçada cinza claro
  - Café acolhedor com parede mostarda e piso xadrez marrom
  - Fundo *Sunburst* radial verde-menta com notas e moedas flutuando (`00:08–00:11`)
  - Hall de portaria clássico com **piso xadrez preto-e-branco**, balcão de madeira, armário, arandelas amarelas na parede e **elevador metálico com portas animadas e seta triangular verde/laranja no topo**
  - Sala de assembleia verde-claro com bandeirinhas coloridas
  - Cobertura ao pôr do sol roxo/laranja com janela quadriculada, poltrona vermelha e porta-retrato dourado (`2019`).
- **Partículas & Micro-Efeitos:** Estrelinhas de 4 pontas (`✦`) cintilando, corações flutuando, confete em queda, bolhas de reclamação subindo da cabeça, gotas d'água no guarda-chuva, fumaça de poeira ao limpar a placa e chuva de moedas douradas no encerramento.
