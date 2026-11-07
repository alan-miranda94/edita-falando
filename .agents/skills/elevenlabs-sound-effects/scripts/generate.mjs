#!/usr/bin/env node

import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

function usage() {
  console.log(`Usage:
  node generate.mjs --text "sound description" --out output.mp3 [options]

Options:
  --duration <seconds>          0.5 to 30
  --loop                        Request a seamless loop
  --prompt-influence <0..1>     Default: 0.3
  --output-format <format>      Default: mp3_44100_128
  --force                       Replace an existing output
  --help                        Show this help
`);
}

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (token === "--help") {
      args.help = true;
    } else if (token === "--loop" || token === "--force") {
      args[token.slice(2)] = true;
    } else if (token.startsWith("--")) {
      const key = token.slice(2);
      const value = argv[index + 1];
      if (!value || value.startsWith("--")) {
        throw new Error(`Missing value for --${key}`);
      }
      args[key] = value;
      index += 1;
    } else {
      throw new Error(`Unexpected argument: ${token}`);
    }
  }
  return args;
}

function numberOption(value, name, minimum, maximum) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < minimum || number > maximum) {
    throw new Error(`${name} must be between ${minimum} and ${maximum}`);
  }
  return number;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    usage();
    return;
  }

  if (!args.text || !args.out) {
    usage();
    throw new Error("Both --text and --out are required");
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    throw new Error("ELEVENLABS_API_KEY is not set");
  }

  const outputPath = path.resolve(args.out);
  if (!args.force) {
    try {
      await access(outputPath);
      throw new Error(`Output already exists: ${outputPath}. Use --force to replace it.`);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }

  const payload = {
    text: args.text,
    model_id: "eleven_text_to_sound_v2",
  };
  if (args.duration !== undefined) {
    payload.duration_seconds = numberOption(args.duration, "--duration", 0.5, 30);
  }
  if (args.loop) payload.loop = true;
  if (args["prompt-influence"] !== undefined) {
    payload.prompt_influence = numberOption(args["prompt-influence"], "--prompt-influence", 0, 1);
  }

  const outputFormat = args["output-format"] || "mp3_44100_128";
  const url = new URL("https://api.elevenlabs.io/v1/sound-generation");
  url.searchParams.set("output_format", outputFormat);

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": apiKey,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`ElevenLabs returned HTTP ${response.status}: ${detail.slice(0, 1000)}`);
  }

  const data = Buffer.from(await response.arrayBuffer());
  if (data.length === 0) throw new Error("ElevenLabs returned an empty audio file");

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, data);
  console.log(`Generated ${outputPath} (${data.length} bytes)`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
