---
name: maestro
description: Rege as skills de edição de reel falado num pedido só - junta bolo-de-camadas (legenda, rosto em card, gráficos, zoom), efeitos (45 efeitos que seguem o rosto), tela-dividida-recorte (pessoa recortada por cima do conteúdo) e o som (grátis por padrão: Openverse, real-sfx e Earshot; ElevenLabs opcional) num reel vertical, a partir de takes brutos ou já cortados, 1080×1920 em HyperFrames. Decide cena a cena qual técnica usar, monta o Roteiro de Cenas para a pessoa aprovar e entrega o vídeo pronto. Use quando pedirem "edição completa", "reel completo", "faz tudo", "maestro", "/maestro", ou quando o pedido misturar efeitos, camadas e tela dividida no mesmo vídeo.
---

# Maestro

O maestro não toca nenhum instrumento: ele diz quem entra e quando. Esta skill **não repete** o conteúdo das outras. Ela decide a ordem, escolhe a técnica de cada cena e chama a skill certa.

| Instrumento | Skill | Quando entra |
|---|---|---|
| A base (5 camadas, legenda, gráficos, zoom) | `bolo-de-camadas` | O vídeo inteiro |
| Efeitos que seguem o rosto | `efeitos` | **Só nas cenas de tela cheia** |
| Pessoa recortada por cima do conteúdo | `tela-dividida-recorte` | Cenas de tela dividida com recorte |
| Efeitos sonoros | Openverse + `real-sfx` + MCP do Earshot (grátis); ElevenLabs opcional | Mixagem |
| Montagem e render | `hyperframes`, `hyperframes-core`, `hyperframes-audio` | Montagem final |

Carregue cada skill **só quando chegar a vez dela**, e siga as regras dela.

Quem usa normalmente não é técnico: responda curto, em português do Brasil, faça o trabalho pela pessoa e não peça para ela rodar comandos.

## A regra de ouro

A skill `efeitos` pinta o efeito direto no quadro inteiro, seguindo o rosto. Se esse vídeo for encolhido ou cortado numa tela dividida, o efeito sai cortado ou desalinhado. Por isso:

> **Efeitos da skill `efeitos` → só em cenas de tela cheia.**
> **Cenas divididas → gráficos do bolo-de-camadas na camada 4.**

## Os 4 formatos de cena

| Formato | Rosto | O que vai em cima | Bom para |
|---|---|---|---|
| **Tela cheia + efeito** | Take inteiro (`take-fx.mp4`) | Um efeito da skill `efeitos` | Gancho, frase de impacto, revelação |
| **Dividida** | Metade de baixo, emenda reta | Gráfico do bolo-de-camadas | Explicação com apoio visual |
| **Dividida com recorte** | Pessoa recortada, cabeça invadindo o conteúdo | Gráfico, print, imagem | Mostrar algo "atrás" da pessoa |
| **Só animação** | Fora da tela (a voz continua) | Gráfico grande no centro | Listas, fluxos, comparações, CTA |

Ritmo: troque de formato a cada ~5 a 10 s. O gancho (quadro 1) é sempre **tela cheia**, com o título já inteiro na tela. No máximo **3 ou 4 efeitos** da skill `efeitos` por reel: efeito demais vira ruído.

## Passo a passo

### 1. Receber e conferir
- Vídeo vertical. Pode vir já cortado ou **bruto**: vários takes numerados numa pasta (`brutos/<nome>/01.mp4, 02.mp4...`), com erros, frases repetidas e pausas. Se vier bruto, faça o passo 2a antes de tudo.
- Se a pessoa tiver uma skill de estilo própria (ex.: `meu-estilo`), carregue-a e use as preferências dela no lugar das perguntas de estilo.
- Pergunte o **nicho/estilo** (lista no `bolo-de-camadas`) e, se houver, 2 ou 3 referências. Se a pessoa não tiver preferência, use o estilo do nicho mais próximo.
- Pergunte os números reais se a fala citar algum. Nunca invente.

### 2a. Juntar e cortar os brutos (decupagem)
1. Junte os takes na ordem dos números.
2. Transcreva com tempo por palavra e marque: frases repetidas (fica a última tentativa, que costuma ser a boa), começos falsos, erros que a pessoa mesma corrigiu e pausas acima de ~0,4 s.
3. Mostre a lista de cortes em linguagem simples ("tirei 3 frases repetidas e 6 pausas: de 58 s para 41 s") e espere o OK.
4. Corte com ffmpeg, com microfade de ~20 ms em cada emenda, e salve como `take.mp4` no projeto. **Nunca altere os arquivos de `brutos/`.**
5. Tudo o que vem depois (transcrição, efeitos, recorte) usa esse `take.mp4`. Mudou o corte, refaça a partir daqui.

### 2. Preparar o take
1. Projeto HyperFrames vertical: `npx hyperframes init <nome> --resolution portrait`; o take vai para a pasta do projeto como `take.mp4`.
2. **Áudio limpo (opcional, só se a pessoa usar a ElevenLabs):** isolador de voz pelo MCP (`voice-isolator`). Troque a faixa de voz pelo áudio limpo, mantendo a duração idêntica. Gasta créditos: avise a pessoa. Sem ElevenLabs, siga com o áudio original.
3. **Transcrição com tempo por palavra** (a da skill `efeitos`: `scripts/words.py`, ou a do HyperFrames). Confira nomes próprios e números.

### 3. Roteiro de Cenas (aprovação obrigatória)
Monte uma tabela e **mostre antes de editar qualquer coisa**:

| Tempo | Fala | Formato | Visual | Efeito (`efeitos`) | Som |
|---|---|---|---|---|---|
| 0,0–3,2 | "Você não precisa saber editar" | Tela cheia | Título do gancho | `backdrop-word` "EDITAR" | riser + impacto |
| 3,2–9,0 | "...a IA faz as 5 camadas..." | Dividida | 5 camadas empilhando | — | pop em cada camada |
| 9,0–14,5 | "...e você só pede" | Dividida com recorte | Chat com o pedido sendo digitado | — | teclado durante a digitação |
| ... | | | | | |

Explique em uma linha por que cada formato foi escolhido. Ajuste até a pessoa aprovar.

### 4. Efeitos (só tela cheia)
Siga a skill `efeitos`:
- Monte `take_effects.json` **só com as janelas de tela cheia** do Roteiro de Cenas (1,5 a 4 s cada).
- Confira os stills, depois renderize `take-fx.mp4`. A duração é igual à do take, então a sincronia se mantém.
- No Windows, o Python fica em `.venv\Scripts\python.exe`.

### 5. Recorte (só se houver cena "dividida com recorte")
Siga a skill `tela-dividida-recorte`: **teste de 5 s primeiro**, avise o tempo estimado e rode o recorte completo em segundo plano. Recorte sempre a partir do `take.mp4` original, nunca do `take-fx.mp4`.

### 6. Montagem no HyperFrames
Siga `bolo-de-camadas` + `hyperframes-core`. Fontes de vídeo por formato:

| Formato | Camada do rosto |
|---|---|
| Tela cheia + efeito | `take-fx.mp4` (mudo) |
| Dividida | `take.mp4` (mudo), enquadrado na metade de baixo |
| Dividida com recorte | `take.mp4` desfocado com degradê + `take-alpha.webm` por cima (mudos) |
| Só animação | nenhum |

- **A voz é uma faixa de áudio própria e contínua** (do take ou do áudio limpo), presente do primeiro ao último quadro, mesmo quando o rosto sai da tela.
- Os vídeos ficam todos mudos e com o mesmo tempo de origem: o segundo 12 de um é o segundo 12 do outro.
- Transições entre formatos de ~0,6 a 0,8 s, com ease in-out e um whoosh.
- A legenda é uma faixa só, contínua, e muda de posição conforme o formato (ver `bolo-de-camadas`).

### 7. Som
Padrão **grátis** (fluxo do guia "Efeitos sonoros com IA", cauhi.com): encontre, encaixe e crie só o que faltar.
- **Encontrar:** gravações reais no Openverse, só com licença que permite uso comercial e modificação (`https://api.openverse.org/v1/audio/?q=<som>&source=freesound&license_type=commercial,modification`). Confira a licença na página original e registre em `sons/CREDITOS.md`. Um kit (whoosh, pop, clique, riser, impacto, teclado) em `sons/kit/`, reutilizado em todos os reels.
- **Encaixar:** skill `real-sfx`, se instalada, com `--voice-safe`: um som por batida visual, voz preservada, MP4 novo e WAV separado. Mostre o plano (`--plan`) antes.
- **Criar o que faltar:** MCP do Earshot (`earshot sfx render ...`), grátis, por código.
- Sem `real-sfx`: coloque os sons do kit direto na composição, um por batida visual.
- **ElevenLabs só se a pessoa pedir** (MCP: `sfx`, `music`, `video-to-music`; ou as skills `elevenlabs-*`). Avise os créditos.
- Trilha só se a pessoa pedir.
- Mixagem com `hyperframes-audio`: voz por volta de −20 LUFS, efeitos 3 a 6 LU abaixo, trilha ~15 LU abaixo.

### 8. Conferir e entregar
1. Stills do gancho e de cada troca de formato: nada cobrindo o rosto; nada importante abaixo de y=1520 nem nos ~130 px da direita (interface do Instagram).
2. Confira que o efeito não "pula" na troca entre `take-fx.mp4` e `take.mp4`.
3. Voz presente do início ao fim.
4. Mostre a prévia do HyperFrames (`npx hyperframes preview --background`) para a pessoa assistir e pedir ajustes ali. Só depois do OK, render final. Diga onde está o arquivo e lembre de assistir no celular antes de postar.

## Ajustes depois
A pessoa pede em palavras ("tira esse efeito", "essa parte em tela dividida", "som mais baixo"). Mude só o necessário:
- Mudou efeito → refaça só o `take-fx.mp4`.
- Mudou formato de cena → só a montagem.
- Mudou o corte do take → refaça tudo a partir do passo 2 (transcrição, efeitos e recorte dependem do take).

## Honestidade
- Nunca invente números, depoimentos, clientes ou telas de app; se for ilustração, escreva "ilustrativo" na tela.
- Sons: só com licença de uso comercial, com os créditos guardados. Plano grátis da ElevenLabs não permite uso comercial: avise se o reel for para um negócio.
- São versões iniciais: a pessoa aprova antes de postar.
