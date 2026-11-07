# Módulo 1 · Instalação

**Objetivo:** deixar o computador pronto e fazer o primeiro pedido.

A aluna já está conversando com você, então o agente (OpenCode ou Claude Code) e a interface (T3 Code) já estão funcionando. Agora instale o resto **você mesma**, mostrando o que está fazendo.

## Passos

### 1. Conferir o que já existe
Rode e anote em `progresso.md`:
- `node --version` (precisa ser 18 ou mais; 22 recomendado)
- `ffmpeg -version`
- `python --version` (Windows: também tente `py --version`)
- `git --version`

### 2. Instalar o que faltar
| Falta | Windows | Mac |
|---|---|---|
| Node.js | `winget install OpenJS.NodeJS.LTS` | `brew install node` |
| ffmpeg | `winget install ffmpeg` | `brew install ffmpeg` |
| Python 3.12 | `winget install Python.Python.3.12` | `brew install python@3.12` |
| Git (traz o Git Bash no Windows) | `winget install Git.Git` | já vem no Mac |

No Mac, se não houver `brew`, peça para a aluna instalar o Homebrew em brew.sh (é o único passo que ela faz).
Depois de instalar no Windows, pode ser preciso **fechar e abrir o terminal** para os comandos aparecerem.

### 3. Instalar as skills do HyperFrames
Na pasta do curso:
```
npx skills add heygen-com/hyperframes
```
Instale no projeto (não globalmente), na pasta `.agents/skills/`, junto das outras skills do curso e confira que `hyperframes`, `hyperframes-core`, `hyperframes-audio` e `hyperframes-cli` apareceram. Teste com `npx hyperframes --help`.

### 4. Preparar a skill de efeitos
Siga a seção "Primeira vez" de `.agents/skills/efeitos/SKILL.md` (`scripts/setup.sh`). No Windows, rode com o Git Bash. Espere aparecer `READY` (1 a 3 minutos na primeira vez).

### 5. Conectar a ElevenLabs
- O MCP já está configurado neste projeto (`opencode.json` e `.mcp.json`).
- **OpenCode:** a aluna roda `opencode mcp auth elevenlabs` (ou você roda e ela faz o login no navegador que abrir) e reinicia o OpenCode.
- **Claude Code:** dentro da sessão, `/mcp`, escolher `elevenlabs` e fazer o login.
- Explique os planos: o **grátis** basta para estudar (~10 mil créditos/mês, um efeito sonoro gasta ~200). Para **postar no negócio**, precisa do **Starter** (uso comercial). Registre o plano em `progresso.md`.
- Confira: liste as vozes com o MCP (não gasta créditos). Se responder, está conectado.

### 6. Primeiro pedido
Peça para a aluna escrever, do jeito dela: *"cria uma pasta com o meu nome dentro de projetos"*. Faça e mostre a pasta criada. É a primeira vitória: ela pediu em português e o computador fez.

### 7. O que são skills
Explique em 3 linhas: skills são "manuais" que ensinam você (a IA) a fazer tarefas específicas. Mostre a pasta `.agents/skills/` e diga para que serve cada uma, usando a tabela do `AGENTS.md`.

## Pronto quando
- Node, ffmpeg, Python e Git funcionando.
- `npx hyperframes --help` responde.
- A skill de efeitos mostrou `READY`.
- A ElevenLabs está conectada.
- A pasta da aluna existe em `projetos/`.

## Erros comuns
- **Comando "não reconhecido" no Windows depois de instalar:** fechar e abrir o terminal.
- **Login da ElevenLabs não abre:** rodar o comando de login de novo; conferir se o navegador bloqueou a janela.
- **Python não encontrado no Windows:** usar `py` no lugar de `python`.
