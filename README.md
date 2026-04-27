# Portfolio — Bruno Kodjaoglanian

Site de portfólio estático construído com o **design system SpaceX** (`DESIGN-spacex.md`):
preto puro + branco espectral, tipografia D-DIN com uppercase e tracking positivo,
seções full-viewport com fotografia cinematográfica e o único elemento interativo:
o ghost button.

## Stack
- HTML5, CSS3, JavaScript vanilla
- Sem build step, sem dependências
- Fonte D-DIN servida via jsDelivr; fallbacks: Arial, Verdana
- Imagens de fundo: Unsplash (hotlinking — substituir por ativos próprios em produção)

## Como rodar localmente

Qualquer servidor estático funciona. Exemplos:

```bash
# Python 3
python3 -m http.server 8080

# Node (npx)
npx serve .
```

Depois acesse `http://localhost:8080`.

## Estrutura
- `index.html` — 5 cenas full-viewport (Hero, Missão, Expertise, Projetos, Contato)
- `styles.css` — design system (cores, tipografia, ghost button, reveal-on-scroll)
- `script.js` — nav scroll state, menu mobile, IntersectionObserver para reveals

## Conteúdo
- LinkedIn: https://www.linkedin.com/in/bruno-k-a70064274/
- GitHub: https://github.com/Kodjaoglanian
- Projetos destacados: Portfolio, ByteBite, OrcaFlex

## Personalização
- Trocar imagens: edite os atributos `style="background-image:url(...)"` em `index.html`
- Cores/tipografia: variáveis CSS em `:root` no `styles.css`
- Adicionar seções: replique o padrão `<section class="scene">` com `scene__overlay` + `scene__content`
