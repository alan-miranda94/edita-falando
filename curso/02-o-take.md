# Módulo 2 · O take

**Objetivo:** a aluna grava um take bom o suficiente só com o celular e deixa o áudio limpo. É um módulo **rápido**: não é o foco do curso.

## Passos

### 1. O básico para gravar (explique em uma mensagem curta)
- **Luz:** de frente para uma janela. Nunca de costas para ela.
- **Apoio:** celular em pé, apoiado (livros, caneca, prateleira), na altura dos olhos. Nada de segurar na mão.
- **Enquadramento:** da cabeça até o meio do peito, com um pouco de espaço acima da cabeça. Fundo simples.
- **Som:** cômodo pequeno e com coisas (quarto). Celular a menos de 1 m. Ventilador e ar desligados.
- **Celular:** modo vídeo, em pé, 1080p ou 4K, modo avião ligado. Toque no rosto na tela para travar o foco.

Se ela quiser os detalhes, ofereça: câmera de trás (melhor qualidade) x frontal (mais fácil), gravar à noite com luminária na frente do rosto, limpar a lente.

### 2. Gravar um take de teste
Peça um vídeo de **30 a 45 segundos** falando sobre o trabalho dela. Se ela travar no que falar, sugira a estrutura: uma frase de gancho, 2 ou 3 frases de conteúdo e uma chamada final.
Ela coloca o arquivo em `meus-videos/` (ou arrasta para o chat).

### 3. Conferir o take
Extraia 2 quadros (`ffmpeg -ss 2 -i <video> -frames:v 1 ...`) e olhe: rosto iluminado? enquadramento ok? Comente em uma linha o que melhorar, se precisar. Não peça perfeição: o "bom o suficiente" serve.

### 4. Limpar o áudio
- Pergunte se ela quer usar o isolador de voz da ElevenLabs (gasta créditos; avise quantos).
- Use o MCP da ElevenLabs (tipo `voice-isolator`). Gere `take-limpo` sem sobrescrever o original.
- Se o isolador devolver só áudio, junte com o vídeo original mantendo a duração exata (`ffmpeg ... -map 0:v -map 1:a -c:v copy -shortest`).
- Deixe ela ouvir o antes e o depois.

## Pronto quando
- Existe um take em `meus-videos/`, conferido.
- Existe a versão com áudio limpo (ou ela escolheu não limpar).
