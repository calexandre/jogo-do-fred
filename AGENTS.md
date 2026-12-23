# Jogo do Fred

A set of touch games for a 2-year-old, in European Portuguese (`pt-PT`). Main device: Blackview LINK 1 Kids (8.68" 800x1340, Android 16, a slow quad Cortex-A53). First built in Muse, now maintained here.

A static PWA with no build step and no dependencies: `index.html` holds all HTML, CSS and JS. Serve it with `python3 -m http.server 8000`. The service worker and install only work on `https://` or `localhost`.

## Game rules

Learned from watching the child play. Do not break them.

- **Every touch answers on contact.** React on `pointerdown`; sound never delays or blocks the reaction, even when `AudioContext` or `fetch` fails.
- **Name first, sound after.** The name of an animal or object is spoken in Portuguese, then it is heard.
- **Real recordings only** for animal sounds, public domain or CC0. Synthesised ones were tried and rejected. Read the author's description before using a download: several CC0 "animal" recordings turned out to be people imitating one.
- **Recorded, lively pt-PT voice** for speech. The device's own voice is only a fallback.
- **European Portuguese, never Brazilian**, in every word the child sees or hears.
- **No spoken praise over the xylophone.** Tapping keys rains stars every 10 taps, silently.
- **Toddler-proof:** huge targets, no way to lose, no complex menus.
- **Adult controls** (export, install) sit behind a 2-second press-and-hold: use `onHold`.

## Things that break silently

- **New files** (sound, voice, icon, font) must be added to `gameFiles()` in `index.html`, or they are missing offline and in the exported ZIP.
- **The cache name** `jogo-do-fred` is written in both `index.html` and `sw.js`; keep them equal.
- **Buttons inside the games** register through `onTap`, which stops the follow-up `click` from firing the action twice. Touch browsers unlock audio only when the finger lifts; the `pointerup` listener on `document` does that, and sounds queue until then.
- **Button counts** come from `fitButtons` and `MIN_CELL`, not from media queries. Size the contents of a button with `--cell`.
- **Speech** plays recorded clips from `assets/voice/`. A new spoken line needs a clip; without one it falls back to the device's own voice.

## Adding an animal or object

1. Add one entry to `animals` or `objects` in `index.html`; pages, offline cache and export follow from the lists.
2. Add `assets/sounds/<key>.mp3` (mono, 1 to 3.5 s, no human voices) and its row in `assets/sounds/SOURCES.md`.
3. Add `assets/voice/animal-<key>.mp3` or `objeto-<key>.mp3`. Clips added after the Muse export use `edge-tts`, voice `pt-PT-RaquelNeural`, `--pitch=+36Hz`, silence trimmed. That service often swallows the first consonant of a word spoken on its own ("Carro" came out as "Arro"): check each new clip with a transcriber, and if it is clipped, generate the word inside a phrase ("Olha o pombo!") and cut the word out.

## Publishing

Every push to `main` deploys to <https://calexandre.github.io/jogo-do-fred/> (`.github/workflows/pages.yml`). The workflow copies a fixed list of files, so add new top-level files there too. The repo and the site are public: keep the family's personal details out of both.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues (`calexandre/jogo-do-fred`) via the `gh` CLI; external PRs are **not** a triage surface. See `docs/agents/issue-tracker.md`.

### Triage labels

Default canonical vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
