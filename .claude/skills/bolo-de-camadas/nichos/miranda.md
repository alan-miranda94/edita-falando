# Nicho: Miranda (IA e automação de processos)

Estilo do David Miranda: falar de inteligência artificial e automação para empresas, com o humano no centro. Editorial e tecnológico ao mesmo tempo — serifa elegante sobre um painel azul-marinho com grade. Para explicar processos, fluxos e mudanças de mentalidade **sem inventar números, clientes ou resultados**.

## Cores e fontes
- Azul principal `#2F6BFF`, azul claro (brilho/palavra ativa) `#7CC4FF`, branco-gelo `#EEF3FA`, marinho `#0A1020`, marinho médio `#14213D`.
- Branco puro `#FFFFFF` só na etiqueta de tema da abertura.
- Google Fonts: **Cormorant Garamond** (títulos, com a palavra-chave em itálico azul claro) e **Montserrat** (etiquetas em caixa alta espaçada, pílulas, nós de fluxo). Carregue antes do render.

## Fundo
Gradiente radial marinho (`#14213D` no centro → `#0A1020` → `#050913` nas bordas) com uma grade fina azul (linhas verticais e horizontais, ~22 % de opacidade) que desliza devagar e não para nunca. Nada de foto de fundo: o painel é o "escritório" de onde a ideia é explicada.

## Rosto (camada 3)
Três formatos, trocando a cada mudança de assunto com transição suave de ~0,7 s (nunca corte seco no meio da palavra):
- **Tela cheia** — só no gancho. O rosto ocupa tudo, escurecido de baixo para cima; o título fica na altura do peito (y≈960), nunca em cima do rosto.
- **Tela dividida** (formato principal, como `refs/04.mp4`) — animação na metade de cima (0–960), rosto em largura total na metade de baixo (960–1920), enquadrado da cabeça ao peito. Uma linha azul brilhante marca a emenda.
- **Tela dividida com recorte** (variação) — a pessoa recortada por cima do conteúdo, com o cenário desfocado subindo em degradê. Siga a skill `tela-dividida-recorte`.
- **Só animação** — o rosto sai da tela e a camada de gráficos cresce (~1,22×) e desce para o centro. Use em explicações visuais: listas de tarefas, fluxos, comparações, o "erro" e a chamada final. A pessoa não precisa aparecer o tempo todo.

Ritmo típico: tela cheia → dividida → só animação → dividida → … alternando a cada cena (~5–15 s).

**A voz é uma faixa de áudio separada** (`<Audio src="take.mp4">` sempre montado + `<OffthreadVideo muted>`), para a fala continuar quando o rosto sai da tela.

## Gráficos por fala (camada 4)
- **Gancho**: etiqueta de tema em retângulo branco com texto marinho (ex.: `IA × PESSOAS`) + título serifado em duas linhas já inteiro no quadro 1; uma faixa de luz varre o título uma vez; um selo inclinado responde a pergunta retórica ("NÃO É").
- **Apresentação**: etiqueta "PRAZER" + nome em serifa com o sobrenome em itálico azul + uma ou duas linhas do que faz.
- **Tese / contraste**: título com símbolo (≠, →) e um ícone de pessoa em linha sobre um processo tracejado.
- **Trabalho repetitivo**: cartão-checklist inclinado em 3D com as tarefas faladas entrando uma a uma e marcadas, e um contador grande "REPETIR ×N" que bate a cada repetição.
- **Máquina × humano**: engrenagem girando, seta e ícone de pessoa; a seta gira 180° em 3D quando a fala inverte o raciocínio.
- **Case / processo**: fluxo de nós circulares (ex.: Cliente → IA → Vendedor) com linha que se desenha e um ponto que percorre o caminho deixando rastro; pílulas embaixo com as etapas faladas. Etiqueta sempre com "· ilustrativo".
- **"Não é isso / isso sim"**: painel que vira em 3D — na frente os itens riscados, no verso os itens marcados.
- **Erro / alerta**: título com a palavra-chave em itálico + dois lados (ex.: relógio que se completa "devolver tempo" × pessoa que se apaga "eliminar a pessoa?").
- **Definição**: pílula ✕ que se transforma em pílula ✓ e um ponto que pula da caixa "REPETIÇÃO" para a caixa "LUGAR CERTO".
- **Convite / CTA**: itens do que vem no perfil + pílula azul "ME ACOMPANHA POR AQUI" que pulsa uma vez, com o nome embaixo.

Um visual novo a cada 2–3 s, entrando ~4 quadros antes da palavra que o nomeia. Não repita na tela o que a legenda já está dizendo no mesmo lugar (texto em cima de texto).

## Legenda (camada 2)
Faixa marinho translúcida (`rgba(10,16,32,.72)`) com borda azul fina, Cormorant 64 px, 1 a 3 palavras por vez; a palavra falada acende em azul claro e itálico. Posição muda com o formato: na emenda (y≈870) na tela dividida, embaixo (y≈1360–1400) em tela cheia e só animação.

## Efeitos
- **Texto**: títulos letra a letra com o espaçamento fechando devagar; palavra-chave em itálico azul claro.
- **Forma virando outra**: pílula ✕ → ✓; seta → seta invertida.
- **Câmera**: grade de fundo sempre em movimento; zoom leve (~7 %) no rosto só nas palavras de virada (contraditório, inverso, confiança, eliminar, certo, acompanha).
- **3D**: checklist inclinado, painel que vira, seta que gira no eixo.
- **Rastro e brilho**: ponto do fluxo com rastro azul; linha da emenda e destaques com brilho azul suave.
- Chegadas suaves (ease-out ~0,6 s, saindo de desfoque e 94 %). Nada de mola exagerada.

## Som (camada 5)
Efeitos gerados com a skill **elevenlabs-sound-effects** (`ELEVENLABS_API_KEY` no `.env`), só nos **momentos-chave** — nada de pop em cada item de lista:
- `whoosh` — toda troca de formato do rosto.
- `impact` — resposta do gancho ("NÃO É") e o "maior erro".
- `riser` + `impact` — a virada de raciocínio ("o caminho é o inverso").
- `tick` — cada batida de contador ("repetir").
- `glitch` — quando a fala nomeia o problema (substituir o humano, riscar tarefas).
- `flip` — painel que vira e forma que se transforma.
- `pop` — chegada do elemento principal de um fluxo.
- `riser` + `chime` — CTA final.

Volumes 0,25–0,5 sob a voz. Sem música, a não ser que peçam.

## Montagem e entrega
- Take bruto com pausas/retakes: cortar pelo SRT (folga ~0,2 s antes e ~0,3 s depois, juntar falas com menos de 0,7 s de intervalo) e descartar ruídos ("aai", "ha ha").
- Corrigir a transcrição antes de animar (termos de IA costumam vir errados: "a ya" → "a IA", "líder/Lidi" → "lead", "automação").
- Entrega final acelerada em **1,5×** (`setpts=PTS/1.5` + `atempo=1.5`, a voz mantém o tom). Guardar também a versão normal.

## Cuidados
Nunca invente números de ganho, nomes de clientes, prints de sistema ou resultados de automação. Casos reais aparecem como "ilustrativo" a menos que o David forneça dados e autorização. Logos de ferramentas só quando a fala citar a marca, e sempre os oficiais.
