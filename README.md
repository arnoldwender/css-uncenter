# :cyclone: CSS Uncenter

**The anti-centering tool — un-center every perfectly aligned element with physics and chaos.**

Built by [Arnold Wender](https://arnoldwender.com)

[:rocket: Live Demo](https://css-uncenter.netlify.app)

![Screenshot](./screenshot.png)

## Features

- 4 un-centering modes — Drift, Earthquake, Gravity, and Full Chaos
- Live preview of your beautifully destroyed layouts
- Before/after comparison slider to admire the damage
- CSS output panel — copy the cursed CSS for your own projects
- Score system that rewards maximum visual destruction
- Hidden chaos panel with secret advanced controls
- Physics-based animations for realistic element displacement
- Confetti when you achieve peak un-centeredness
- Chrome DevTools Panel clone — inspect your un-centered elements in a pixel-perfect DevTools replica
- Lighthouse Centering Report — SVG gauge visualizations scoring how far off-center your elements are
- Fake Changelog — version history of CSS centering techniques that were deliberately broken
- Pro Tier (3 tiers) — Basic, Professional, and Enterprise levels of un-centering power

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — lightning-fast dev server and builds
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — physics-based animations and transitions
- **canvas-confetti** — celebration effects
- **html2canvas** — before/after screenshot export
- **Lucide React** — icon set

## Getting Started

```bash
# Clone the repository
git clone https://github.com/arnoldwender/css-uncenter.git
cd css-uncenter

# Install dependencies
npm ci

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Verification

```bash
npm run typecheck
npm run lint
npm test
npm run test:storage
```

The animation root uses `LazyMotion` with `domAnimation`; mounted animated elements use `m`. Shared layout animations, drag and pan would require revisiting that feature bundle. Screenshot and confetti libraries load when used.

After a build, `node scripts/bundle-budget.mjs dist` checks the initial JavaScript + CSS budget (300,000 bytes) and the largest chunk (200,000 bytes).

## Contributing

Contributions are welcome! Check out [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to get involved.

## License

This project is licensed under the [MIT License](LICENSE).
