#!/usr/bin/env node

import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const API = "https://api.elevenlabs.io";
const MODELS_WITHOUT_LANGUAGE_CODE = new Set(["eleven_multilingual_v2", "eleven_multilingual_v1"]);

function usage() {
  console.log(`Usage:
  Single line:
    node tts.mjs --voice <voice_id> --text "texto" --out narracao.mp3 [options]
    node tts.mjs --voice <voice_id> --text-file fala.txt --out narracao.mp3 [options]

  Batch (one file per line, with continuity between lines):
    node tts.mjs --request falas.json --out-dir ./audio [options]

  List voices (needs the voices_read permission):
    node tts.mjs --list-voices [--gender female]

Options:
  --model <id>              Default: eleven_v3 (also eleven_multilingual_v2, eleven_flash_v2_5, eleven_v4)
  --lang <code>             ISO 639-1, default: pt (ignored by multilingual_v2)
  --stability <0..1>        eleven_v3 accepts 0 (creative), 0.5 (natural), 1 (robust)
  --similarity <0..1>       similarity_boost
  --style <0..1>            style exaggeration (multilingual_v2)
  --speed <0.7..1.2>        speaking speed
  --seed <int>              deterministic sampling
  --output-format <fmt>     Default: mp3_44100_128
  --no-timestamps           Skip the <out>.json alignment file
  --env-file <path>         .env to read ELEVENLABS_API_KEY from (default: nearest .env upward)
  --force                   Replace existing outputs
  --help                    Show this help
`);
}

function parseArgs(argv) {
  const flags = new Set(["help", "force", "no-timestamps", "list-voices"]);
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith("--")) throw new Error(`Unexpected argument: ${token}`);
    const key = token.slice(2);
    if (flags.has(key)) {
      args[key] = true;
      continue;
    }
    const value = argv[index + 1];
    if (value === undefined || value.startsWith("--")) throw new Error(`Missing value for --${key}`);
    args[key] = value;
    index += 1;
  }
  return args;
}

function numberOption(value, name, minimum, maximum) {
  if (value === undefined) return undefined;
  const number = Number(value);
  if (!Number.isFinite(number) || number < minimum || number > maximum) {
    throw new Error(`${name} must be between ${minimum} and ${maximum}`);
  }
  return number;
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function findEnvFile(start) {
  let dir = path.resolve(start);
  for (;;) {
    const candidate = path.join(dir, ".env");
    if (await exists(candidate)) return candidate;
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

async function loadApiKey(envFile) {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  const file = envFile ? path.resolve(envFile) : await findEnvFile(process.cwd());
  if (file && (await exists(file))) {
    const content = await readFile(file, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?ELEVENLABS_API_KEY\s*=\s*(.*)\s*$/);
      if (match) return match[1].trim().replace(/^["']|["']$/g, "");
    }
  }
  throw new Error("ELEVENLABS_API_KEY is not set (environment or .env)");
}

async function request(apiKey, url, init = {}) {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", "xi-api-key": apiKey, ...(init.headers || {}) },
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`ElevenLabs returned HTTP ${response.status}: ${detail.slice(0, 1000)}`);
  }
  return response;
}

function wordsFromAlignment(alignment) {
  if (!alignment?.characters?.length) return [];
  const { characters, character_start_times_seconds: starts, character_end_times_seconds: ends } = alignment;
  const words = [];
  let current = null;
  for (let index = 0; index < characters.length; index += 1) {
    const char = characters[index];
    if (/\s/.test(char)) {
      if (current) words.push(current);
      current = null;
      continue;
    }
    if (!current) current = { text: "", start: starts[index], end: ends[index] };
    current.text += char;
    current.end = ends[index];
  }
  if (current) words.push(current);
  return words.map((word) => ({ text: word.text, start: round(word.start), end: round(word.end) }));
}

function round(value) {
  return Math.round(value * 1000) / 1000;
}

function buildVoiceSettings(source) {
  const settings = {};
  const stability = numberOption(source.stability, "stability", 0, 1);
  const similarity = numberOption(source.similarity ?? source.similarity_boost, "similarity", 0, 1);
  const style = numberOption(source.style, "style", 0, 1);
  const speed = numberOption(source.speed, "speed", 0.7, 1.2);
  if (stability !== undefined) settings.stability = stability;
  if (similarity !== undefined) settings.similarity_boost = similarity;
  if (style !== undefined) settings.style = style;
  if (speed !== undefined) settings.speed = speed;
  if (source.use_speaker_boost !== undefined) settings.use_speaker_boost = Boolean(source.use_speaker_boost);
  return Object.keys(settings).length ? settings : undefined;
}

async function synthesize(apiKey, job) {
  const outputPath = path.resolve(job.out);
  const metaPath = outputPath.replace(/\.[^.]+$/, "") + ".json";
  if (!job.force && (await exists(outputPath))) {
    throw new Error(`Output already exists: ${outputPath}. Use --force to replace it.`);
  }

  const payload = { text: job.text, model_id: job.model };
  if (job.lang && !MODELS_WITHOUT_LANGUAGE_CODE.has(job.model)) payload.language_code = job.lang;
  if (job.voiceSettings) payload.voice_settings = job.voiceSettings;
  if (job.seed !== undefined) payload.seed = Number(job.seed);
  if (job.previousText && job.model !== "eleven_v3") payload.previous_text = job.previousText;
  if (job.nextText && job.model !== "eleven_v3") payload.next_text = job.nextText;

  const endpoint = job.timestamps ? "/with-timestamps" : "";
  const url = new URL(`${API}/v1/text-to-speech/${encodeURIComponent(job.voice)}${endpoint}`);
  url.searchParams.set("output_format", job.outputFormat);

  const response = await request(apiKey, url, { method: "POST", body: JSON.stringify(payload) });

  let audio;
  let meta = null;
  if (job.timestamps) {
    const data = await response.json();
    audio = Buffer.from(data.audio_base64 || "", "base64");
    const alignment = data.alignment || data.normalized_alignment;
    const ends = alignment?.character_end_times_seconds || [];
    meta = {
      id: job.id,
      text: job.text,
      voice_id: job.voice,
      model_id: job.model,
      language_code: payload.language_code ?? null,
      voice_settings: job.voiceSettings ?? null,
      audio: path.basename(outputPath),
      duration_s: ends.length ? round(ends[ends.length - 1]) : null,
      words: wordsFromAlignment(alignment),
      alignment,
    };
  } else {
    audio = Buffer.from(await response.arrayBuffer());
  }

  if (audio.length === 0) throw new Error("ElevenLabs returned an empty audio file");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, audio);
  if (meta) await writeFile(metaPath, JSON.stringify(meta, null, 2));

  const duration = meta?.duration_s != null ? ` ${meta.duration_s}s` : "";
  console.log(`Generated ${outputPath} (${audio.length} bytes${duration})${meta ? ` + ${path.basename(metaPath)}` : ""}`);
  return meta;
}

async function listVoices(apiKey, gender) {
  const response = await request(apiKey, `${API}/v1/voices`);
  const { voices = [] } = await response.json();
  for (const voice of voices) {
    const labels = voice.labels || {};
    if (gender && labels.gender !== gender) continue;
    console.log(
      [voice.name, voice.voice_id, voice.category, labels.gender, labels.accent, labels.language, labels.description]
        .map((value) => value ?? "")
        .join(" | "),
    );
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    usage();
    return;
  }

  const apiKey = await loadApiKey(args["env-file"]);

  if (args["list-voices"]) {
    await listVoices(apiKey, args.gender);
    return;
  }

  const defaults = {
    model: args.model || "eleven_v3",
    lang: args.lang || "pt",
    outputFormat: args["output-format"] || "mp3_44100_128",
    timestamps: !args["no-timestamps"],
    force: Boolean(args.force),
    seed: args.seed,
  };

  if (args.request) {
    const spec = JSON.parse(await readFile(path.resolve(args.request), "utf8"));
    const outDir = path.resolve(args["out-dir"] || spec.out_dir || path.dirname(path.resolve(args.request)));
    const voice = args.voice || spec.voice_id;
    if (!voice) throw new Error("Batch needs voice_id in the request file or --voice");
    const lines = spec.lines || [];
    if (!lines.length) throw new Error("Request file has no lines");
    const baseSettings = { ...(spec.voice_settings || {}), ...pickSettings(args) };
    const ext = formatExtension(spec.output_format || defaults.outputFormat);
    const results = [];
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      if (!line.id || !line.text) throw new Error(`Line ${index} needs id and text`);
      results.push(
        await synthesize(apiKey, {
          ...defaults,
          id: line.id,
          text: line.text,
          voice: line.voice_id || voice,
          model: args.model || line.model_id || spec.model_id || defaults.model,
          lang: args.lang || line.language_code || spec.language_code || defaults.lang,
          outputFormat: args["output-format"] || spec.output_format || defaults.outputFormat,
          seed: line.seed ?? spec.seed ?? defaults.seed,
          voiceSettings: buildVoiceSettings({ ...baseSettings, ...(line.voice_settings || {}) }),
          previousText: lines[index - 1]?.text,
          nextText: lines[index + 1]?.text,
          out: path.join(outDir, `${line.id}.${ext}`),
        }),
      );
    }
    if (defaults.timestamps) {
      const manifest = results.map((meta) => ({
        id: meta.id,
        audio: meta.audio,
        duration_s: meta.duration_s,
        words: meta.words,
      }));
      const manifestPath = path.join(outDir, "manifest.json");
      await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
      console.log(`Wrote ${manifestPath}`);
    }
    return;
  }

  const text = args.text ?? (args["text-file"] ? await readFile(path.resolve(args["text-file"]), "utf8") : undefined);
  if (!text || !args.out || !args.voice) {
    usage();
    throw new Error("--voice, --out and --text (or --text-file) are required");
  }
  await synthesize(apiKey, {
    ...defaults,
    id: path.basename(args.out).replace(/\.[^.]+$/, ""),
    text: text.trim(),
    voice: args.voice,
    voiceSettings: buildVoiceSettings(pickSettings(args)),
    out: args.out,
  });
}

function pickSettings(args) {
  const settings = {};
  for (const key of ["stability", "similarity", "style", "speed"]) {
    if (args[key] !== undefined) settings[key] = args[key];
  }
  return settings;
}

function formatExtension(format) {
  const codec = format.split("_")[0];
  return { mp3: "mp3", pcm: "pcm", opus: "opus", ulaw: "ulaw", alaw: "alaw" }[codec] || "mp3";
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
