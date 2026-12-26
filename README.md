# Jogo do Fred

Jogos de toque para crianças de 2 anos: animais e objetos com o nome dito em
português e o som real a seguir, balões para rebentar, formas, cores e música.

Funciona em tablet, telemóvel e computador, e instala-se a partir do browser:
**<https://calexandre.github.io/jogo-do-fred/>**

## Instalar no tablet

- **Android (Chrome):** abre o endereço e mantém premido **📲 Instalar**,
  no topo, durante 2 segundos. Em alternativa: menu ⋮ → Adicionar ao ecrã principal.
- **iPad (Safari):** abre o endereço, mantém premido **📲 Instalar** durante
  2 segundos e segue os três passos: Partilhar → Adicionar ao ecrã principal → Adicionar.

Na primeira vez deixa o jogo aberto uns segundos com internet, para guardar os
sons. Depois disso funciona sem rede, e atualiza-se sozinho quando há rede.

Para a criança não sair do jogo, usa **Fixar apps** no Android ou **Acesso
guiado** no iPad.

## Correr no computador

```sh
python3 -m http.server 8000
# depois abre http://localhost:8000
```

Abrir o ficheiro diretamente (`file://`) não chega: os browsers bloqueiam os sons.

## Estrutura

- `index.html`: o jogo completo (HTML, CSS e JS num só ficheiro, sem build)
- `sw.js`: faz o jogo abrir sem internet
- `manifest.webmanifest`: nome, ícones e ecrã inteiro da app instalada
- `assets/sounds/`: 30 sons de animais e 18 de objetos (gravações PD/CC0, ver
  `SOURCES.md`)
- `assets/voice/`: 108 clips de voz (nomes, cores, elogios, contagens)
- `assets/fonts/`: Baloo 2 (licença OFL)
- `assets/icons/`: ícones da app, gerados a partir de `icon.svg`

## Publicar

Cada push para `main` publica o jogo no GitHub Pages. Se o alojares noutro sítio,
tem de ser num endereço `https://`: sem isso não dá para instalar nem jogar sem
internet.

## Quantos botões aparecem

Quanto maior o ecrã, mais botões. `MIN_CELL`, no `index.html`, define o tamanho
mínimo de cada botão: aumenta-o para ter menos botões e maiores.

## Exportar

No jogo, mantém premido o botão ⬇️ no topo durante 2 segundos: a página gera um
ZIP com o código e todos os sons.
