# Módulo 4 · Som de graça

**Objetivo:** o reel do Módulo 3 ganha efeitos sonoros no lugar certo, sem gastar créditos. Fluxo baseado no guia [Efeitos sonoros com IA](https://cauhi.com/pt-br/learn/ai-sound-effects): **encontre, encaixe e crie só o que faltar**.

| Etapa | Ferramenta | O que faz |
|---|---|---|
| Encontrar | **Openverse** | Busca gravações reais com licença livre |
| Encaixar | **Real SFX** (skill) | Acha os momentos que pedem som e coloca cada efeito no quadro certo, preservando a voz |
| Criar | **Earshot** (MCP) | Cria por código o som que não foi encontrado |

A ElevenLabs é opcional (bônus B1). Não use aqui sem a aluna pedir.

## Passos

### 1. Encontrar sons (Openverse)
Explique em uma frase: *"o Openverse é uma biblioteca grátis de sons gravados de verdade; cada som tem uma licença, e a gente só pega os que deixam usar no seu negócio"*.

- Busque pela API, que não pede chave: `https://api.openverse.org/v1/audio/?q=whoosh&source=freesound&license_type=commercial,modification`
- Monte um kit pequeno, que serve para todos os reels: whoosh, pop, clique, riser, impacto, teclado.
- Mostre 2 ou 3 opções de cada (nome, duração, licença) e deixe ela escolher. Ela pode ouvir na página original.
- Salve em `sons/kit/` e registre os créditos em `sons/CREDITOS.md` (título, autor, licença, link). **Confira a licença na página original antes de salvar.**
- Cadastre o kit no Real SFX: na pasta da skill, `python scripts/setup.py add-library kit <caminho>/sons/kit --tier main --index`.

### 2. Encaixar (Real SFX)
Carregue a skill **`real-sfx`** e siga o caminho dela para um projeto HyperFrames com voz:
- Ela lê o projeto e o vídeo, acha os momentos (entradas de texto, trocas de cena, efeitos) e escolhe os sons do kit e dos sons de interface.
- Use `--voice-safe`: a voz é o que importa.
- Mostre o plano antes (`mix.py ... --plan`): uma tabela simples com tempo, momento e som.
- O resultado é um MP4 novo **e** um WAV separado só com os efeitos. Nunca sobrescreva o vídeo anterior.

A skill não ouve: ela mede. Diga à aluna em que momentos vale ela prestar atenção.

### 3. Criar o que faltar (Earshot)
Se algum momento ficou sem som adequado, crie pelo MCP do Earshot (ou `earshot sfx render <som> -o sons/<nome>.wav`). Ensine a descrever um som: **ação + material + intensidade**, ex.: *"whoosh rápido e suave, de ar passando"*. Encaixe o som novo e refaça a mixagem.

### 4. Ouvir e ajustar
Regra simples: **voz na frente, efeitos um pouco abaixo, trilha (se houver) bem baixinha**. Peça para ela ouvir com fone e no celular. Abaixe ou tire qualquer efeito que esconda a voz.

Trilha: só se ela pedir. Opções grátis: Openverse (também tem música, com a mesma checagem de licença) ou a ElevenLabs no bônus B1.

## Pronto quando
- `sons/kit/` existe e `sons/CREDITOS.md` lista as licenças.
- O reel com som está em `prontos/`, aprovado por ela.

## Se travar no Windows
O guia original foi escrito para Mac. Se o Real SFX falhar, use `python` no lugar de `python3`, rode os scripts da pasta da skill, defina `PYTHONUTF8=1` e, em PowerShell, passe JSON por arquivo. Se ainda assim não funcionar, encaixe os sons do kit direto na composição com `hyperframes-audio` e registre o problema em `progresso.md`.
