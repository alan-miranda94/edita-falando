# Módulo 4 · Som com IA

**Objetivo:** a aluna gera efeitos sonoros e uma trilha, e entende o volume certo de cada um.

Use o **MCP da ElevenLabs** (login pela conta). Se ela preferir chave de API, use as skills `elevenlabs-sound-effects` e `elevenlabs-tts`. **Avise os créditos antes de cada geração.**

## Passos

### 1. Kit de efeitos sonoros
Gere um kit pequeno, que vai servir para todos os reels dela (gera uma vez, reutiliza sempre):
- whoosh (transição)
- pop (algo aparecendo)
- clique (botão, item marcado)
- riser + impacto (revelação)
- teclado (texto sendo digitado)

Salve em `projetos/<nome-dela>/sons/`. Deixe ela ouvir e trocar o que não gostar.
Ensine a descrever um som: **ação + material + intensidade**. Ex.: *"whoosh rápido e suave, de ar passando"*.

### 2. Trilha
Duas formas; deixe ela escolher:
- **Pela descrição:** *"trilha calma, piano leve, sem bateria, para fundo de fala"*.
- **A partir do vídeo:** a IA ouve o clima do take e cria a trilha (tipo `video-to-music` no MCP).

### 3. Narração por IA (só explicar)
Quando faz sentido: vídeo sem rosto, corrigir uma frase sem regravar. Quando não: no vídeo dela falando para a câmera, a voz dela é o que gera confiança. Se ela quiser testar, liste as vozes do MCP e gere uma frase curta.

### 4. Volumes
Explique a regra simples: **voz na frente, efeitos um pouco abaixo, trilha bem baixinha**. A mixagem de verdade acontece na montagem (Módulo 5, skill `hyperframes-audio`).

### 5. Licença
Relembre: plano grátis = não pode usar comercialmente e precisa dar crédito à ElevenLabs. Para o negócio dela, Starter.

## Pronto quando
- O kit de sons existe em `projetos/<nome-dela>/sons/`.
- Ela tem uma trilha (ou decidiu não usar).
