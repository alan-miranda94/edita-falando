---
name: tela-dividida-recorte
description: Tela dividida em 3 camadas para reels falados — conteúdo/animação em cima, o fundo original da pessoa desfocado subindo com degradê de transparência, e a pessoa recortada (sem fundo) nítida por cima, com a cabeça invadindo a área do conteúdo. Use quando pedirem "pessoa por cima do conteúdo", "recorte da pessoa", "tela dividida com recorte", "fundo desfocado com degradê", ou o estilo da referência de split com a pessoa sobreposta. Funciona em Remotion (padrão) ou HyperFrames e combina com a skill bolo-de-camadas (camada 3, o rosto).
---

# Tela dividida com recorte (3 camadas)

Um formato de rosto para reels verticais 1080×1920. Em vez de uma emenda reta entre conteúdo e rosto, a pessoa **sai de dentro do próprio cenário** e fica **na frente** do conteúdo:

1. **Conteúdo** (atrás) — a animação, os gráficos, prints, textos. Ocupa a metade de cima (y≈0–1000).
2. **Fundo original desfocado** (meio) — o mesmo take, borrado e levemente escurecido, com uma máscara de degradê: opaco embaixo, transparente em cima. É o que funde conteúdo e cenário sem linha de corte.
3. **Pessoa recortada** (frente) — o take sem fundo, nítido. A cabeça e os ombros sobem por cima da parte de baixo do conteúdo.

A voz é sempre uma faixa de áudio separada (`<Audio src="take.mp4">`); os dois vídeos ficam `muted`.

## Antes de começar

- Precisa de: Node.js, ffmpeg, `npx hyperframes` (para o recorte) e um projeto Remotion (`npx create-video@latest`) ou HyperFrames.
- O take deve estar **já cortado e final** (o recorte é feito sobre ele; se o corte mudar, o recorte precisa ser refeito).
- Funciona melhor com fundo liso/claro, boa luz e pouca movimentação de mãos na frente do rosto.
- **Avise a pessoa** que: o recorte é lento (roda um modelo de IA local quadro a quadro, mais lento sem GPU); cabelo, óculos e mãos podem ter bordas imperfeitas (o fundo desfocado atrás disfarça bem).

## Passo a passo

### 1. Teste curto primeiro (sempre)
Recorte 5 s antes de processar tudo e mostre um still para aprovação:

```powershell
ffmpeg -y -ss 10 -t 5 -i public/take.mp4 -c:v libx264 -crf 18 -an public/teste-5s.mp4
npx hyperframes remove-background public/teste-5s.mp4 -o public/teste-5s-alpha.webm --quality best
```

Se `--info` mostrar só CPU, estime o tempo total a partir do teste e informe a pessoa antes de seguir.

### 2. Recorte completo
```powershell
npx hyperframes remove-background public/take.mp4 -o public/take-alpha.webm --quality best
```
Opcional, se a silhueta borrada da pessoa aparecer como "fantasma" no fundo: gere também a placa de fundo com a pessoa removida e use-a na camada 2.
```powershell
npx hyperframes remove-background public/take.mp4 -o public/take-alpha.webm -b public/take-fundo.webm --quality best
```
Rode em background (é demorado) e não reprocesse sem necessidade.

### 3. Montar as camadas (Remotion)

```tsx
import {AbsoluteFill, Audio, OffthreadVideo, staticFile} from 'remotion';

// ajuste por take: quanto descer a pessoa para a cabeça ficar em y≈620–720
const DESCE = 300;
// onde o degradê do fundo começa (transparente) e termina (opaco), em px da tela
const FADE_DE = 560, FADE_ATE = 1000;

export const SplitRecorte: React.FC<{conteudo: React.ReactNode}> = ({conteudo}) => {
  const mask = `linear-gradient(180deg, transparent ${FADE_DE}px, rgba(0,0,0,.85) ${(FADE_DE + FADE_ATE) / 2}px, #000 ${FADE_ATE}px)`;
  return (
    <AbsoluteFill>
      {/* camada 1: conteúdo */}
      <AbsoluteFill>{conteudo}</AbsoluteFill>

      {/* camada 2: fundo original desfocado com degradê de transparência */}
      <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
        <OffthreadVideo muted src={staticFile('take.mp4')}
          style={{width: 1080, height: 1920, transform: `translateY(${DESCE}px) scale(1.08)`,
            filter: 'blur(18px) brightness(.7) saturate(.9)'}} />
        {/* opcional: tingir com a cor do estilo */}
        <AbsoluteFill style={{background: 'rgba(10,16,32,.25)'}} />
      </AbsoluteFill>

      {/* camada 3: pessoa recortada, nítida, por cima */}
      <OffthreadVideo muted transparent src={staticFile('take-alpha.webm')}
        style={{position: 'absolute', width: 1080, height: 1920, transform: `translateY(${DESCE}px)`,
          filter: 'drop-shadow(0 20px 40px rgba(0,0,0,.45))'}} />

      {/* a voz, separada */}
      <Audio src={staticFile('take.mp4')} />
    </AbsoluteFill>
  );
};
```

Regras da montagem:
- Os dois vídeos usam **o mesmo `translateY`** (e a mesma escala, fora o `scale(1.08)` do desfoque, que só esconde as bordas borradas), senão a pessoa "escorrega" do cenário.
- `transparent` no `OffthreadVideo` é obrigatório para o alpha do `.webm`.
- Se usar a placa `take-fundo.webm` na camada 2, troque o `src` e mantenha o desfoque.
- Em HyperFrames: a mesma ordem de camadas — `<video>` do conteúdo/composição, `<video>` do take com `filter: blur()` e `mask-image`, e o `.webm` com alpha por cima; áudio do take numa trilha própria.

### 4. Layout e áreas seguras
- **Cabeça** entre y≈620 e 760; o queixo/ombros na altura da antiga emenda (~960).
- **Conteúdo importante** (títulos, números, logos) em y≈200–600, **acima da cabeça**. O que estiver entre 600 e 1000 pode ficar atrás da pessoa — use para imagens/prints de apoio, não para texto que precise ser lido.
- **Legenda** sobre o peito, y≈1300–1450 (faixa escura translúcida), ou logo acima da cabeça se o conteúdo deixar espaço. Nada importante abaixo de y=1520 nem nos ~130 px da direita (interface do Instagram).
- Margens laterais ≥ 90 px.

### 5. Transições com os outros formatos
Combina com tela cheia e "só animação" (ver `bolo-de-camadas`):
- Para **só animação**: anime `DESCE` até ~1500 (a pessoa e o fundo descem e saem) enquanto o conteúdo cresce para o centro.
- Para **tela cheia**: anime `DESCE` até 0 e `FADE_DE/FADE_ATE` até 0, e reduza o `blur` até 0 — o cenário volta a ficar inteiro e nítido.
- Transição de ~0,6–0,8 s com ease in-out, com um *whoosh* (efeitos da skill `elevenlabs-sound-effects`).

### 6. Ajustes finos (pergunte à pessoa)
- Intensidade do desfoque (12–24 px) e do escurecimento (0,6–0,85).
- Onde o degradê começa/termina (mais alto = cenário invade mais o conteúdo).
- Fundo com as cores reais ou tingido com a cor do estilo.
- Sombra/brilho em volta da pessoa (sombra suave dá profundidade; um contorno leve na cor do estilo destaca em fundos escuros).

## Conferência antes do render final
1. Stills de 3–4 momentos: a cabeça não cobre título nem número; não há "fantasma" da pessoa no fundo; bordas do cabelo e dos óculos aceitáveis.
2. Confira que pessoa e fundo estão alinhados (mesmo deslocamento) e sincronizados (mesmo take, mesmos tempos).
3. Áudio presente em todo o vídeo, inclusive quando a pessoa sai da tela.
4. Só depois do OK, render completo.

## Cuidados
- Se o take for recortado/reeditado depois, refaça o `take-alpha.webm` (senão perde a sincronia).
- Não use o recorte para colocar a pessoa em cenários que sugiram lugares ou situações que não aconteceram.
