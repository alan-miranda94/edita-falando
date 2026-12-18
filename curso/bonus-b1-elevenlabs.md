# Bônus B1 · ElevenLabs (opcional)

**Objetivo:** para quem quer ir além do som grátis: limpar o áudio do take, gerar trilha, narração ou dublagem. **Gasta créditos:** avise quantos antes de cada geração e nunca repita uma geração para "tentar de novo" sem perguntar.

## 1. Conectar
- O MCP já está configurado neste projeto (`opencode.json` e `.mcp.json`).
- **OpenCode:** `opencode mcp auth elevenlabs` (a aluna faz o login no navegador que abrir) e reinicia o OpenCode.
- **Claude Code:** dentro da sessão, `/mcp`, escolher `elevenlabs` e fazer o login.
- Se ela preferir chave de API, use as skills `elevenlabs-sound-effects` e `elevenlabs-tts`.
- Confira listando as vozes (não gasta créditos). Se responder, está conectado.

**Planos:** o grátis basta para estudar, mas **não permite uso comercial** e exige crédito à ElevenLabs. Para postar no negócio dela, precisa do **Starter**. Registre o plano em `progresso.md`. Confira os valores atuais no site antes de informar.

## 2. O que dá para fazer
| Uso | Como |
|---|---|
| Limpar o áudio do take | Isolador de voz (`voice-isolator`). Gere `take-limpo` sem sobrescrever o original. Se vier só o áudio, junte ao vídeo mantendo a duração (`ffmpeg ... -map 0:v -map 1:a -c:v copy -shortest`). Deixe ela ouvir antes e depois |
| Efeitos sonoros | `sfx` pelo MCP. Gere um kit uma vez e reutilize, para economizar |
| Trilha | Por descrição (`music`) ou a partir do vídeo (`video-to-music`) |
| Narração | Só faz sentido em vídeo sem rosto ou para corrigir uma frase. No vídeo dela falando, a voz dela gera mais confiança |
| Dublagem | O reel em inglês ou espanhol |

Mixagem com `hyperframes-audio`: voz na frente (~−20 LUFS), efeitos 3 a 6 LU abaixo, trilha ~15 LU abaixo.
