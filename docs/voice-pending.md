# Voice clips pending

New spoken lines waiting for Muse to generate the MP3 in the original
voice. See `docs/adr/0001-voice-clips-generated-by-muse.md`.

Add one row per line: exact filename, exact text to speak. Remove the row
in the same commit that adds the delivered MP3 to `assets/voice/`.

| File | Text |
| --- | --- |
| `assets/voice/animal-rato.mp3` | "Rato!" (the clip Muse delivered on 2026-12-23 was broken: only a vowel is heard, 3 KB; the current file is an edge-tts stand-in) |
