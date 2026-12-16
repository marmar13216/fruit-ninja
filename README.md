# Fruit Ninja (HTML5 + JavaScript + Visão Computacional)

Jogo estilo **Fruit Ninja** desenvolvido em HTML5 Canvas, CSS e JavaScript puro, com suporte a **dois modos de controle**: **Mouse / Toque** e **Câmera (Visão Computacional com MediaPipe Hands)**.

---

## Funcionalidades

- **Tela Inicial, Tela de Jogo e Game Over:** interface completa com placar, recorde salvo no `localStorage`, contador de moedas, vidas e painel de reinício.
- **Física e Progressão Gradual:** frutas lançadas da parte inferior da tela com ângulo e força aleatórios; gravidade e quantidade de frutas aumentam gradativamente durante a partida.
- **Sistema de Vidas e Bombas:**
  - O jogador começa com **3 vidas** (deixar uma fruta normal cair custa 1 vida).
  - Cortar uma **bomba** encerra a partida imediatamente.
- **Combos e Fruta Gigante:**
  - Cortar **3 ou mais frutas** em sequência rápida (`0.36s`) concede bônus de combo.
  - **Fruta Gigante:** requer múltiplos cortes (`4` a `6`) no ar até se partir e conceder bônus extra.
- **Power-Ups com Animações:**
  - **★ 2X Pontos (`8s`):** dobra os pontos ganhos em frutas, fruta gigante e combos.
  - **❄ Câmera Lenta (`7s`):** desacelera o tempo de frutas, bombas e ondas na tela.
- **Efeitos Sonoros Sintetizados:** áudio gerado em tempo real via **Web Audio API** (corte, lâmina, combo, power-up, bomba, perda de vida e lojinha), com botão para silenciar.
- **Lojinha Ninja e Moedas (`1 ponto = 1 moeda`):**
  - Moedas acumulam entre partidas no `localStorage`.
  - Desbloqueie e equipe **7 backgrounds**, **7 sets de frutas** e **8 lâminas** diferentes.
- **Modo Visão Computacional (Webcam):**
  - **Background ao vivo:** no modo câmera, a imagem espelhada da webcam vira o fundo do jogo.
  - **Rastreamento contínuo:** a lâmina segue o **dedo indicador** em tempo real.
  - **☝️ Dedo indicador levantado:** ativa o corte.
  - **✊ Mão fechada:** para de cortar.
  - **👍 Joinha:** inicia o jogo na tela inicial e recomeça na tela de Game Over.

---

## Estrutura do Projeto

- `index.html` — Estrutura das telas (inicial, jogo, Game Over), HUD, modal da lojinha e importação do `@mediapipe/hands`.
- `style.css` — Estilização da UI, backgrounds da lojinha, responsividade e modo câmera em tela cheia.
- `java.js` — Loop do jogo, física, renderização no Canvas, áudio (Web Audio API), lojinha, combos, power-ups, fruta gigante e reconhecimento de gestos com webcam.
- `Makefile` — Atalhos para servidor local e verificação do código.

---

## Como Executar

> **Importante:** Para utilizar o **Modo Câmera (webcam)** sem restrições do navegador sobre `file://`, execute o projeto via servidor HTTP local (também é necessária conexão com a internet para carregar o `@mediapipe/hands` via CDN).

Usando o `Makefile`:

```bash
make serve
```

Depois, abra no navegador (ou execute `make open` em outro terminal):

```text
http://localhost:8000
```

Para usar outra porta:

```bash
make serve PORT=3000
```

Sem `make`, você pode iniciar diretamente com Python:

```bash
python -m http.server 8000
```

---

## Verificação

Para validar a sintaxe do JavaScript e a correspondência dos IDs entre `index.html` e `java.js`:

```bash
make check
```
