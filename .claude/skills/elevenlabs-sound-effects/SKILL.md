---
name: elevenlabs-sound-effects
displayName: "ElevenLabs Sound Effects"
allowed-tools: Bash(node *)
description: >
  Generate isolated sound effects from text with the ElevenLabs Text to Sound
  Effects API. Use for SFX such as typewriter keys, clicks, whooshes, impacts,
  transitions, ambience, interface sounds, and short cinematic effects. Also
  triggers on "sound effect", "SFX", "efeito sonoro", "som de maquina de
  escrever", or an explicit request to generate a sound effect with ElevenLabs.
homepage: https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert
license: MIT
---

# ElevenLabs Sound Effects

Generate an isolated sound effect from a descriptive text prompt through the
official ElevenLabs Text to Sound Effects API.

## When to use

Use this skill for a single effect or a short sound-design layer:

- Typewriter keys or a typewriter sequence
- Keyboard, button, notification, or interface sounds
- Whooshes, risers, transitions, impacts, hits, and UI confirmations
- Footsteps, room tone, ambience, mechanical sounds, and foley
- Cinematic or game sound effects
- Seamless loops when the prompt describes a continuous texture

Do not use this skill for speech, voice cloning, transcription, or full music.
Use the ElevenLabs music-generation skill for songs and instrumentals.

## Requirements

- Node.js 18 or newer. Node 22+ is recommended because the helper uses the
  built-in `fetch` API.
- An ElevenLabs API key with access to sound generation.
- The key stored in the `ELEVENLABS_API_KEY` environment variable.
- A text prompt describing the sound.

Never put the API key in a prompt, source file, command argument, log, report,
or committed file. Never print the key. If the variable is missing, stop and
ask the operator to configure it.

On PowerShell, set the key for the current session without displaying it:

```powershell
$env:ELEVENLABS_API_KEY = "<your-key>"
```

## API contract

Endpoint:

```text
POST https://api.elevenlabs.io/v1/sound-generation
```

Required header:

```text
xi-api-key: $ELEVENLABS_API_KEY
```

Request body:

```json
{
  "text": "Close-up recording of a vintage mechanical typewriter typing several characters, crisp individual key clicks, subtle carriage movement",
  "duration_seconds": 5,
  "prompt_influence": 0.75,
  "model_id": "eleven_text_to_sound_v2"
}
```

Supported controls:

- `text` is required and should describe the audible result, not the visual.
- `duration_seconds` accepts `0.5` to `30` seconds. Omit it to let the API
  choose an appropriate duration.
- `loop` is optional and requests a seamless loop. Use it only for continuous
  textures or backgrounds, not a one-shot click.
- `prompt_influence` accepts `0` to `1`. Start around `0.6` to `0.8` when the
  sound must closely follow a specific brief.
- `model_id` is `eleven_text_to_sound_v2`.
- `output_format` is a query parameter. Use `mp3_44100_128` for a practical
  video asset, or `pcm_44100` when an uncompressed source is required and the
  account supports it.

The response is the generated audio file, not JSON. Save the response bytes
directly to the requested output path.

## Generate with the helper

The bundled helper avoids an SDK dependency:

```powershell
node .agents/skills/elevenlabs-sound-effects/scripts/generate.mjs `
  --text "Crisp vintage typewriter key clicks, several distinct keystrokes, subtle carriage return, dry close-miked foley" `
  --duration 5 `
  --prompt-influence 0.75 `
  --output-format mp3_44100_128 `
  --out .\assets\typewriter.mp3
```

For a seamless loop:

```powershell
node .agents/skills/elevenlabs-sound-effects/scripts/generate.mjs `
  --text "Soft continuous mechanical office ambience with subtle typewriter activity, seamless loop, no music" `
  --duration 10 `
  --loop `
  --out .\assets\office-loop.mp3
```

The helper creates parent directories and refuses invalid durations or missing
API keys. It does not overwrite an existing output unless `--force` is given.

## Prompting guidance

Describe the sound in terms of:

- Source: vintage typewriter, glass hit, phone notification, paper movement
- Perspective: close-miked, distant, overhead, inside a room
- Material: metal, plastic, wood, glass, paper, rubber
- Action: one click, several keystrokes, a carriage return, a rising whoosh
- Character: dry, crisp, warm, exaggerated, subtle, cinematic, realistic
- Timing: short one-shot, distinct transients, sustained texture, seamless loop
- Exclusions: no music, no voice, no melody, no background noise when needed

For a typewriter scene, prefer one generated layer containing distinct key
transients and a carriage return. If precise per-character synchronization is
needed, generate a short clean click or a longer sequence and edit/duplicate it
locally with the video timeline. Do not ask the model to synchronize to an
unknown video timecode.

## Verification

After generation:

1. Confirm the output exists and is non-empty.
2. Inspect it with `ffprobe` to confirm it contains an audio stream.
3. Listen for unwanted voice, music, clipping, or excessive reverb.
4. If used in a video, mix it below dialogue and align the transients to the
   visual animation. Keep the original generated file and record the prompt,
   model, duration, and format in the project report.

Example verification:

```powershell
ffprobe -v error -show_entries format=duration:stream=codec_name,codec_type,sample_rate,channels -of default=noprint_wrappers=1 .\assets\typewriter.mp3
```

## Failure handling

- `401`: check `ELEVENLABS_API_KEY` without printing it.
- `422`: validate `duration_seconds`, `prompt_influence`, and the request body.
- Empty or corrupt output: retry once with a simpler prompt and an explicit
  duration, then inspect the HTTP status and response body.
- Rate limit or service failure: preserve the request details and retry later;
  do not create a fake placeholder while claiming the effect was generated.

## Privacy and licensing

Only send the minimum descriptive prompt needed. Do not include secrets,
private dialogue, or personal data in the prompt. Confirm the account's plan
and intended usage rights before commercial distribution.
