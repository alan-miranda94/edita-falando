---
name: elevenlabs-tts
displayName: "ElevenLabs Text to Speech"
allowed-tools: Bash(node *)
description: >
  Generate narration / voiceover audio from text with the ElevenLabs Text to
  Speech API, with word-level timestamps for syncing animations and captions.
  Use for narrated videos, voiceover lines per scene, character intros, and
  any spoken audio in Portuguese or other languages. Triggers on "narração",
  "locução", "gerar as falas", "voz da ElevenLabs", "TTS", "voiceover",
  "text to speech", or an explicit request to generate speech with ElevenLabs.
homepage: https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps
license: MIT
---

# ElevenLabs Text to Speech

Generate spoken audio from text through the official ElevenLabs API. Every
generation also writes a `.json` sidecar with character and word timestamps,
so the video timeline can sync to the exact moment a word is spoken (e.g.
trigger a collage when the narrator says a name).

Do not use this skill for sound effects (`elevenlabs-sound-effects`) or music
(`elevenlabs-music-generation`).

## Requirements

- Node.js 18+ (built-in `fetch`).
- `ELEVENLABS_API_KEY` in the environment **or** in the nearest `.env` file
  (searched upward from the working directory; override with `--env-file`).
- The key needs the **Text to Speech** permission. `--list-voices` also needs
  **Voices → Read**.
- A `voice_id`. Get it from the ElevenLabs Voice Library ("Copy voice ID") or
  run `--list-voices`.

Never print, log, or commit the key. If it is missing or lacks permissions,
stop and ask the operator to fix it in the ElevenLabs dashboard (API Keys).

## Script

`scripts/tts.mjs` (relative to this skill's directory).

### One line

```powershell
node .agents/skills/elevenlabs-tts/scripts/tts.mjs `
  --voice <voice_id> `
  --text "Esse é o Pedro. Ele tá soldando paralamas pra quarenta carrocinhas." `
  --out .\audio\pedro.mp3
```

Writes `pedro.mp3` and `pedro.json`.

### Batch (recommended for a script with several scenes)

Create a request file:

```json
{
  "voice_id": "<voice_id>",
  "model_id": "eleven_v3",
  "language_code": "pt",
  "voice_settings": { "stability": 0.5, "similarity": 0.75 },
  "lines": [
    { "id": "01-pedro", "text": "Esse é o Pedro. ..." },
    { "id": "02-lula", "text": "Esse é o Lula. ...", "voice_settings": { "speed": 1.05 } }
  ]
}
```

```powershell
node .agents/skills/elevenlabs-tts/scripts/tts.mjs --request .\audio\falas.json --out-dir .\audio
```

Outputs `<id>.mp3` + `<id>.json` per line and a `manifest.json` with
`{ id, audio, duration_s, words: [{ text, start, end }] }` for every line.
Per-line `voice_id`, `model_id`, `language_code`, `seed`, and
`voice_settings` override the file-level values; CLI flags override both.

Existing files are never overwritten unless `--force` is passed — regenerate a
single line by deleting its files or by running the one-line mode with
`--force`.

### List voices

```powershell
node .agents/skills/elevenlabs-tts/scripts/tts.mjs --list-voices --gender female
```

Prints `name | voice_id | category | gender | accent | language | description`.

## Options

| Flag | Meaning |
| --- | --- |
| `--model` | `eleven_v3` (default, most expressive, supports audio tags), `eleven_multilingual_v2` (stable, long-form), `eleven_flash_v2_5` (fast/cheap), `eleven_v4` |
| `--lang` | ISO 639-1 code, default `pt`. Not sent for `eleven_multilingual_v2` (unsupported there; the model infers the language from the text) |
| `--stability` | 0–1. For `eleven_v3` use `0` (creative), `0.5` (natural) or `1` (robust) |
| `--similarity` | `similarity_boost`, 0–1 |
| `--style` | Style exaggeration 0–1 (multilingual_v2) |
| `--speed` | 0.7–1.2 |
| `--seed` | Deterministic sampling for reproducible takes |
| `--output-format` | Default `mp3_44100_128` |
| `--no-timestamps` | Skip the alignment sidecar (plain endpoint) |
| `--force` | Overwrite existing files |

## Writing the text

- Write exactly what should be spoken: numbers in words when the reading
  matters ("quarenta", not "40"), no stage directions in brackets unless they
  are v3 audio tags.
- `eleven_v3` understands inline audio tags in English, e.g. `[sarcastic]`,
  `[sighs]`, `[laughs]`, `[whispers]`, `[excited]`, `[pause]`. Use sparingly
  — one or two per line — to shape a comedic, ironic narrator. Tags are not
  spoken but do appear in the alignment; ignore bracketed tokens when syncing.
- Punctuation drives pacing: `...` for a beat, `!` for punch, a new sentence
  for a pause. Capitalized words ("QUARENTA!") add emphasis on v3.
- Brazilian Portuguese sounds best with a native PT-BR voice. Default voices
  speak Portuguese through the multilingual models but keep a light accent.
- `eleven_v3` ignores `previous_text`/`next_text`; for multilingual/flash
  models the batch mode sends neighbouring lines automatically for continuity.

## Syncing to video

Use the `words` array in each sidecar (seconds, relative to the start of that
line's audio). To trigger an element when a word is spoken:

```
absolute_time = line_start_in_timeline + word.start
```

In HyperFrames, place each line as an `<audio>` clip at its timeline start and
derive animation start times from `manifest.json`.

## Verification

1. Confirm each output exists and is non-empty.
2. `ffprobe -v error -show_entries format=duration -of csv=p=0 <file>.mp3`
   should match `duration_s` in the sidecar (± a few ms).
3. Listen for mispronounced names, wrong language/accent, clipped endings, or
   unwanted tag readings; regenerate only the failing line with `--force`
   (optionally with a different `--seed`).
4. Record voice, model, settings, and seed in the project notes so takes can
   be reproduced.

## Failure handling

- `401` / `missing_permissions`: the key lacks Text to Speech (or Voices Read
  for listing). Ask the operator to enable it — do not print the key.
- `422`: check `voice_settings` ranges, model id, and `language_code`.
- `quota_exceeded`: report remaining work; do not create placeholder audio
  while claiming it was generated.
- Voice not found (`404`): the voice must be added to "My Voices" in the
  account before the API can use it.

## Privacy and licensing

Only send the text to be spoken. Confirm the account plan allows commercial
use of generated audio before publishing.
