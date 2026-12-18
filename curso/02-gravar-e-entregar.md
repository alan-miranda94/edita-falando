# Módulo 2 · Gravar e entregar

**Objetivo:** a aluna grava um take bom o suficiente só com o celular e entrega para você do jeito certo. Módulo **rápido**: não é o foco do curso.

## Passos

### 1. O básico para gravar (uma mensagem curta)
- **Luz:** de frente para uma janela. Nunca de costas para ela.
- **Apoio:** celular em pé, apoiado (livros, caneca, prateleira), na altura dos olhos.
- **Enquadramento:** da cabeça até o meio do peito, com um pouco de espaço acima da cabeça. Fundo simples.
- **Som:** cômodo pequeno e com coisas (quarto). Celular a menos de 1 m. Ventilador e ar desligados.
- **Celular:** modo vídeo, em pé, 1080p ou 4K, modo avião ligado.

Diga também: **pode errar e repetir a frase** sem parar de gravar. Você corta os erros depois.

### 2. Gravar um take de teste
Peça um vídeo de **30 a 45 segundos** falando sobre o trabalho dela. Se ela travar, sugira: uma frase de gancho, 2 ou 3 frases de conteúdo e uma chamada final. Pode ser em mais de um take.

### 3. Entregar
Ensine o jeito de entregar, que vai valer para todos os vídeos:
- Uma pasta por vídeo dentro de `brutos/`, com um nome curto (ex.: `brutos/dica-agenda/`).
- Os takes numerados na ordem: `01.mp4`, `02.mp4`...
- Se quiser que apareçam fotos, prints ou o logo, coloque em `imagens/`. Você escolhe a que combina com a fala.

Se ela preferir, pode só arrastar o vídeo para o chat: você salva na pasta certa.

### 4. Conferir
Extraia 2 quadros (`ffmpeg -ss 2 -i <video> -frames:v 1 ...`) e olhe: rosto iluminado? enquadramento ok? Comente em uma linha o que melhorar, se precisar. Não peça perfeição: o "bom o suficiente" serve.

## Pronto quando
- Existe uma pasta em `brutos/` com os takes numerados, conferidos.
