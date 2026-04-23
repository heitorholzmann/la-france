# PRD — Apresentação Interativa "La France"

## Problema Original
Criar um site de apresentação interativo sobre a França em estilo Art Deco contemporâneo (Elegância Parisiense Moderna), com 12 slides navegáveis, música de fundo, glassmorphism, animações em cascata, galerias interativas e timeline histórica.

## Arquitetura
- **Frontend-only React app** (sem backend além do template padrão)
- **React Router** com rota única `/` renderizando `<Presentation />`
- **Framer Motion** para animações (AnimatePresence, Ken Burns, cascata)
- **YouTube IFrame API** para música de fundo e playlist embutida
- **Tailwind + CSS Variables** com tokens navy/gold/cream
- **Fontes**: Playfair Display (títulos) + Lato (corpo)

### Estrutura de componentes
```
/app/frontend/src/
├── App.js                              # Rota → Presentation
├── index.css                           # Design tokens + fontes + utilities
├── lib/slidesData.js                   # Todos os textos/imagens/playlist
├── pages/Presentation.jsx              # Orquestrador + keyboard nav
└── components/presentation/
    ├── SlideShell.jsx                  # BG + vinheta + deco corners
    ├── SlideNavigator.jsx              # Setas + dots + contador + logo
    ├── BackgroundMusic.jsx             # YT API + toggle Le Festin
    ├── FoodGallery.jsx                 # Galeria de 4 pratos
    ├── MusicPlayer.jsx                 # Iframe + playlist
    ├── Eyebrow.jsx                     # Rótulo com hairlines douradas
    ├── DecoCorner.jsx                  # Corner ornaments SVG
    ├── SlideRenderer.jsx               # Dispatcher por tipo
    └── slides/
        ├── HeroSlide.jsx               # Slide 1 & 12
        ├── InfoSlide.jsx               # Slides 2, 5, 9
        ├── FoodSlide.jsx               # Slide 3
        ├── MusicSlide.jsx              # Slide 4
        ├── ListSlide.jsx               # Slide 6
        ├── QuoteSlide.jsx              # Slide 7
        ├── ColumnsSlide.jsx            # Slide 8 (2 colunas)
        ├── ColumnsThreeSlide.jsx       # Slide 11 (3 colunas)
        └── TimelineSlide.jsx           # Slide 10
```

## Personas
- **Estudante** apresentando trabalho sobre a França (público-alvo principal)
- **Professor** avaliando apresentação cultural
- **Espectador** em sala de aula / projeção

## Requisitos Centrais (estáticos)
- 12 slides navegáveis (Hero → Welcome → Food → Music → Religion → Curiosities → Reflection → Critical → Tradition → Timeline → Influence → Merci)
- Navegação: teclado (← → Space PageUp/Down Home End), setas laterais, dots
- Música de fundo "Le Festin" em loop a 30% via YouTube API + toggle visual
- Playlist YouTube embutida (La Vie en Rose, Non Je Ne Regrette Rien, Les Champs-Élysées)
- Galeria interativa de 4 pratos com AnimatePresence
- Paleta navy #0f2234 + gold #d4af37, fontes Playfair Display + Lato
- Molduras Art Deco, glassmorphism, Ken Burns nos fundos, animações em cascata
- Contador 01 / 12, logo "La France"

## Implementado — 16/04/2026
- ✅ 12 slides completos com conteúdo em português (termos franceses como eyebrow)
- ✅ Design Art Deco (corner ornaments SVG, hairlines douradas, gradiente dourado em títulos italicizados)
- ✅ Ken Burns (scale 1.08 → 1 em 12s), AnimatePresence entre slides, cascata de entrada (0.15s, 0.3s, 0.5s…)
- ✅ Música de fundo Le Festin (YT ID: zk1sdqr80m4) em loop, volume 30%, toggle com aura-ping
- ✅ Playlist musical selecionável (3 tracks)
- ✅ Galeria de comida com 4 pratos (Croissant, Ratatouille, Escargots, Macarons)
- ✅ Timeline vertical com 9 entradas (52 a.C. → Hoje) e linha dourada com glow
- ✅ 2 colunas (Luzes/Sombras) e 3 colunas (Moda/Cinema/Filosofia)
- ✅ Quote slide com aspas gigantes decorativas
- ✅ Testes frontend: 23/24 checks passando (96%)
- ✅ Fix: botão de música reposicionado para `bottom-24` para não sobrepor o badge Emergent

## Backlog / Próximos passos (P1)
- Pré-carregar todas as imagens dos slides para transições instantâneas
- Modo tela cheia (Fullscreen API) com tecla F
- Barra de progresso animada no topo durante a apresentação
- Modo de exportação em PDF (slides estáticos)
- Opção de modo apresentador com notas laterais
- Animação de transição entre slides (wipe dourado, fade com parallax)

## Backlog (P2)
- i18n: alternar entre português / francês / inglês
- Tema escuro alternativo (modo matinée, tons bege/dourado mais claros)
- Autoplay com timer configurável por slide
- Compartilhamento social com cards Open Graph
