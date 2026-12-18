# Módulo 1 · Preparar o computador

**Objetivo:** deixar o computador pronto com **dois pedidos** da aluna. Ela não digita comandos: você faz tudo e ela só clica em "permitir" quando o T3 Code perguntar.

A aluna já está conversando com você, então o agente (OpenCode ou Claude Code) e o T3 Code já funcionam. Se ela perguntar, explique em 2 linhas a diferença: *"no chat, a IA só conversa; aqui, ela faz as coisas no seu computador: cria pastas, instala programas e edita vídeos"*.

## Passos

### 1. Prompt 1: o estúdio
Peça para a aluna escrever, do jeito dela, algo como: *"cria as pastas do meu estúdio"*. Então crie, na pasta do curso:

| Pasta | Para quê (explique assim) |
|---|---|
| `brutos/` | Os vídeos do jeito que saem do celular. Uma pasta por vídeo, takes numerados |
| `sons/` | Os sons que vamos baixar ou criar |
| `imagens/` | Suas fotos, prints e logos, para a IA usar quando combinar com o que você fala |
| `projetos/` | Onde a IA monta cada edição (você não precisa mexer) |
| `prontos/` | Os vídeos finalizados, prontos para postar |

`brutos/` já existe. Mostre as pastas criadas. É a primeira vitória: ela pediu em português e o computador fez.

### 2. Prompt 2: instalar tudo
Peça para ela escrever: *"instala tudo o que você precisa para editar vídeo"*. Explique em uma frase que vai demorar alguns minutos e que ela só precisa clicar em "permitir".

Primeiro **confira o que já existe** e mostre uma listinha (tem / falta): `node --version` (18 ou mais; 22 recomendado), `ffmpeg -version`, `python --version` (Windows: também `py --version`), `git --version`, `uv --version`.

Depois instale o que faltar:

| Falta | Windows | Mac |
|---|---|---|
| Node.js | `winget install OpenJS.NodeJS.LTS` | `brew install node` |
| ffmpeg | `winget install Gyan.FFmpeg` | `brew install ffmpeg` |
| Git (traz o Git Bash no Windows) | `winget install Git.Git` | já vem no Mac |
| uv (instalador de Python) | `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 \| iex"` | `curl -LsSf https://astral.sh/uv/install.sh \| sh` |
| Python | `uv python install --default 3.13` | `uv python install --default 3.13` |

No Mac, se não houver `brew`, peça para a aluna instalar o Homebrew em brew.sh (é o único passo que ela faz).
No Windows, depois de instalar, pode ser preciso **fechar e abrir o terminal** para os comandos aparecerem.

Em seguida, as ferramentas de edição:

1. **HyperFrames** (monta o vídeo e abre a prévia): na pasta do curso, `npx skills add heygen-com/hyperframes`, instalando no projeto em `.agents/skills/`. Confira `hyperframes`, `hyperframes-core`, `hyperframes-audio` e `hyperframes-cli`, e teste com `npx hyperframes --help`.
2. **Efeitos** (efeitos que seguem o rosto): siga a seção "Primeira vez" de `.agents/skills/efeitos/SKILL.md` (`scripts/setup.sh`; no Windows, pelo Git Bash). Espere aparecer `READY` (1 a 3 minutos na primeira vez).
3. **Real SFX** (encaixa sons reais no vídeo):
   - `git clone https://github.com/Clipwing/skills.git ferramentas/clipwing-skills`
   - Copie `ferramentas/clipwing-skills/skills/real-sfx` para `.agents/skills/real-sfx`.
   - Na pasta da skill: `python scripts/setup.py init --uisfx --index` e depois `python scripts/setup.py check`. O `init --uisfx` baixa 78 sons de interface CC0 (uso livre, sem crédito).
4. **Earshot** (cria por código os sons que faltarem, sem gastar créditos):
   - `uv tool install "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot"`
   - O MCP já está configurado neste projeto (`.mcp.json` e `opencode.json`). Com Claude Code, se não aparecer em `/mcp`, rode `claude mcp add earshot --scope user -- earshot mcp`.
   - Teste: `earshot sfx render whoosh_fast/crisp -o sons/teste-whoosh.wav`. Toque o arquivo para ela ouvir.

Avise que o agente precisa ser **reiniciado** (fechar e abrir a conversa no T3 Code) para enxergar as skills e o MCP novos. Registre em `progresso.md` o que foi instalado.

**A ElevenLabs não é instalada aqui.** Ela é opcional (bônus B1, `curso/bonus-b1-elevenlabs.md`).

## Pronto quando
- As 5 pastas existem.
- Node, ffmpeg, Python, Git e uv funcionando.
- `npx hyperframes --help` responde e a skill de efeitos mostrou `READY`.
- `setup.py check` do Real SFX passa e o Earshot gerou o whoosh de teste.

## Erros comuns
- **Comando "não reconhecido" no Windows depois de instalar:** fechar e abrir o terminal.
- **Python não encontrado no Windows:** usar `py` no lugar de `python`, ou `uv run python`.
- **Real SFX no Windows com nome de pasta acentuado:** defina `PYTHONUTF8=1` antes do comando.
- **Earshot não aparece como MCP:** reiniciar o agente; conferir se `earshot --help` responde no terminal.
