# Colégio Sousa Brasil — Landing Page

Projeto React + Vite construído a partir do briefing técnico enviado
(Framer Motion, scroll suave com Lenis, cursor customizado, Intersection
Observer, componentização por seção), adaptado ao conteúdo real da escola.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (geralmente http://localhost:5173).

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── components/
│   ├── Navbar/          menu fixo, muda de fundo ao rolar, menu mobile animado
│   ├── Hero/             seção 100vh com CTAs e stats
│   ├── About/             cards de diferenciais
│   ├── Services/          segmentos de ensino (Infantil, Fundamental I, Integral)
│   ├── Process/           timeline do processo de matrícula
│   ├── Testimonials/      depoimentos com efeito glass
│   ├── CTA/                chamada final com gradiente animado
│   ├── Footer/             links, redes sociais, contato
│   ├── CustomCursor/       cursor customizado com lag e hover
│   ├── FloatingBackground/ blobs e partículas animadas
│   ├── WhatsappFloat/      botão flutuante do WhatsApp
│   └── Reveal.jsx          wrapper de scroll-reveal reutilizável
├── hooks/
│   ├── useLenis.js         inicializa o scroll suave (Lenis)
│   └── useRipple.js        efeito ripple nos botões
└── styles/global.css       tokens de design (cores, tipografia, sombras)
```

## Conteúdo

Textos e dados (endereço, WhatsApp, Instagram, segmentos de ensino)
baseados nas informações reais do Colégio Sousa Brasil em Pacatuba, CE.
Os depoimentos são exemplos ilustrativos — substitua por relatos reais
de famílias quando disponíveis.
