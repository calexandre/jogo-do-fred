# Jogo do Fred

A set of touch games for a 2-year-old, in European Portuguese (`pt-PT`). Main device: Blackview Link 1 (8.7" Android tablet, 800x1340). First built in Muse, now maintained here.

A static PWA with no build step and no dependencies: `index.html` holds all HTML, CSS and JS. Serve it with `python3 -m http.server 8000`. The service worker and install only work on `https://` or `localhost`.

## Things that break silently

- **New files** (sound, voice, icon, font) must be added to `gameFiles()` in `index.html`, or they are missing offline and in the exported ZIP.
- **The cache name** `jogo-do-fred` is written in both `index.html` and `sw.js`; keep them equal.
- **Buttons inside the games** register through `onTap`, never a bare `pointerdown`: touch browsers unlock audio only when the finger lifts, and `onTap` waits for that.
- **Button counts** come from `fitButtons` and `MIN_CELL`, not from media queries. Size the contents of a button with `--cell`.
- **Speech** plays recorded clips from `assets/voice/`. A new spoken line needs a clip; without one it falls back to the device's own voice.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues (`calexandre/jogo-do-fred`) via the `gh` CLI; external PRs are **not** a triage surface. See `docs/agents/issue-tracker.md`.

### Triage labels

Default canonical vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
