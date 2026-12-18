# Edita Falando

Curso de edição de vídeo com IA para quem nunca editou nada. Você grava no celular, **descreve o que quer em português** e a IA edita: corta os erros, coloca legenda, efeitos e som. O curso leva cerca de 1h30.

Esta pasta é o curso **para a IA**. Ela lê as instruções daqui e te guia passo a passo, fazendo a parte técnica por você.

## Como começar

1. **Instale um agente de IA** no computador (aula 1.2 do curso):
   - [OpenCode](https://opencode.ai) ou [Claude Code](https://claude.com/claude-code), com o modelo de IA que você preferir
2. **Instale o T3 Code** (também na aula 1.2) e conecte o agente: [t3.codes](https://t3.codes)
3. **Baixe esta pasta**:
   ```
   git clone https://github.com/alan-miranda94/edita-falando.git
   ```
   Ou abra https://github.com/alan-miranda94/edita-falando, clique em **Code → Download ZIP** e descompacte.
   O repositório é privado: você precisa ter recebido o convite de acesso.
4. **Abra a pasta `edita-falando` no T3 Code** e escreva:
   > **vamos começar o curso**

A IA vai cumprimentar, perguntar algumas coisas e seguir com você módulo por módulo. Se você fechar e voltar outro dia, é só dizer **"continuar o curso"**: ela lembra onde parou (arquivo `progresso.md`).

## O que tem aqui

| Pasta / arquivo | Para quê |
|---|---|
| `AGENTS.md` | As instruções para a IA (você não precisa ler) |
| `curso/` | O passo a passo de cada módulo, para a IA |
| `.agents/skills/` | As habilidades de edição que a IA usa (funciona com vários agentes e modelos) |
| `progresso.md` | Onde você parou (a IA atualiza sozinha) |
| `brutos/` | Coloque aqui os vídeos que você gravar, uma pasta por vídeo |
| `sons/`, `imagens/`, `projetos/`, `prontos/` | Criadas no Módulo 1: sons, suas fotos e prints, as edições e os vídeos prontos |

## Módulos

0. Boas-vindas
1. Preparar o computador (dois pedidos e está pronto)
2. Gravar e entregar
3. O primeiro pedido (com prévia antes de finalizar)
4. Som de graça
5. Seu estilo vira skill

Bônus: ElevenLabs, editar pelo celular, vídeo longo em 5 reels, cenas geradas por IA e os bastidores da edição.

## Você vai precisar de

- Um computador (Windows ou Mac)
- Um celular para gravar
- Uma conta num agente de IA
- Opcional (bônus): uma conta na [ElevenLabs](https://elevenlabs.io). O plano grátis basta para estudar; para postar no seu negócio, o plano Starter (uso comercial). O som do curso é grátis

## Créditos

As skills `efeitos` e `bolo-de-camadas` são de terceiros, sob licença MIT. As licenças originais estão dentro das pastas delas em `.agents/skills/`.

O fluxo de som do Módulo 4 segue o guia [Efeitos sonoros com IA](https://cauhi.com/pt-br/learn/ai-sound-effects) e usa ferramentas de terceiros instaladas no seu computador durante o Módulo 1: [Real SFX](https://github.com/Clipwing/skills) (Clipwing, MIT) e [Earshot](https://github.com/Leonxlnx/earshot) (MIT). Os sons do [Openverse](https://openverse.org) têm licenças próprias, conferidas em cada download.
