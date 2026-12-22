# Jogo do Fred

Jogo de toques para o Fred: animais com o nome dito em português e o som
real a seguir, balões para rebentar, formas e cores, e música.

## Como correr

Serve esta pasta com qualquer servidor estático e abre o `index.html`:

```sh
python3 -m http.server 8000
# depois abre http://localhost:8000
```

Também funciona tal e qual no GitHub Pages. Abrir o ficheiro diretamente
(`file://`) mostra o jogo, mas alguns browsers bloqueiam o carregamento
dos MP3s nesse modo.

## Estrutura

- `index.html` — o jogo completo (HTML, CSS e JS num só ficheiro)
- `assets/sounds/` — 18 sons reais de animais (gravações PD/CC0)
- `assets/voice/` — 67 clips de voz gravados (nomes, elogios, contagens)

## Exportar outra vez

No jogo, mantém premido o botão ⬇️ no topo durante 2 segundos: a página
gera um ZIP novo com o código e todos os sons.
