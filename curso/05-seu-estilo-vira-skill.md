# Módulo 5 · Seu estilo vira skill

**Objetivo:** guardar o jeito de editar da aluna numa skill dela. Depois disso, cada vídeo novo é: gravar, colocar em `brutos/` e fazer **um pedido só**.

## Passos

### 1. O que é uma skill (3 linhas)
*"Skill é um manual que fica guardado e ensina a IA a fazer uma coisa do seu jeito. Até agora eu usei os manuais que vieram com o curso. Agora vamos escrever o seu."*

### 2. Referências
Peça 2 ou 3 reels de que ela goste (dela ou de outras pessoas). Extraia quadros, olhe e diga em 3 linhas o que vai aproveitar: ritmo dos cortes, como a legenda entra, cores, fonte.

### 3. Efeitos preferidos
Mostre esta lista curta (da skill `efeitos`) e peça para ela marcar de 3 a 5:

| Efeito | Quando usar |
|---|---|
| Holofote (`glitter-spotlight`) | Frase mais importante do vídeo |
| Palavra gigante atrás (`backdrop-word`) | Uma palavra-chave |
| Zoom rápido (`lean-in`) | Ênfase rápida |
| Aproximação lenta (`slow-push`) | Momento emocional ou de virada |
| Checklist (`todo` / `checklist`) | Quando ela lista passos |
| Carimbo (`reject-stamp`) | "Não faça isso", mitos |
| Mensagens (`messages`) | Conversas ou pedidos de clientes |
| Contagem (`countdown-flip`) | "3 dicas", contagens |
| Capa com título (`cover-star`) | Abertura |
| Botão seguir (`tap`) | Chamada final |

Se ela quiser ver um, aplique num trecho curto do reel dela e mostre a imagem.

### 4. Salvar como skill
Quando ela gostar, peça para ela dizer: *"salva como uma skill"*. Crie `.agents/skills/meu-estilo/SKILL.md` com:
- `name: meu-estilo` e uma descrição que diga quando usar (ex.: "editar os reels de <nome> no estilo dela").
- Nicho, cores, fonte e posição da legenda.
- Efeitos preferidos e quantos por vídeo (no máximo 3 ou 4).
- Ritmo: tamanho dos cortes, pausas que ficam.
- Sons: o kit em `sons/kit/` e o volume que ela aprovou.
- O que ela não gosta (o que pediu para tirar nos ajustes).
- O fluxo: seguir a skill `maestro` com essas preferências; Roteiro de Cenas e prévia antes do render; som pelo Real SFX.

Mostre o arquivo em linguagem simples e deixe ela ajustar.

### 5. Teste final
Ela grava um vídeo novo (ou usa outro take), coloca em `brutos/` e faz **um pedido só**: *"edita o vídeo da pasta X no meu estilo"*. Siga a skill `meu-estilo`. Pare só no Roteiro de Cenas e na prévia para ela aprovar. Render e `prontos/`.

## Pronto quando
- `.agents/skills/meu-estilo/SKILL.md` existe e ela aprovou.
- O segundo reel saiu com um pedido só.

Marque o curso como concluído em `progresso.md`. Sugira o próximo passo: um reel por semana. Mostre os bônus (`AGENTS.md`), caso ela queira ir além.
