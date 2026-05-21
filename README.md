# Flora — Plant Explorer

A responsive plant discovery web app for browsing species, filtering by category, searching by name, and reading care guides.

<!-- Uncomment and update after deploying -->
<!-- **Live demo:** https://your-demo-url.vercel.app -->

## Features

- **Home** — Hero section, stats, and featured plants
- **Plant catalog** — Browse 10 plants with category filters and live search
- **Plant details** — Full descriptions, difficulty, origin, and care tips (light, water, humidity, temperature)
- **About** — Overview of the app and tech stack
- **Responsive layout** — Mobile-friendly navigation and grids
- **Accessibility** — Semantic HTML, `aria-label`s, and lazy-loaded images

## Tech stack

| Category | Tools |
|----------|--------|
| UI | React 19, CSS (custom properties) |
| Routing | React Router 7 |
| Build | Vite 7 |
| Linting | ESLint |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20+ recommended)
- npm

### Install and run

```bash
git clone https://github.com/YOUR_USERNAME/flora.git
cd flora
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
flora/
├── public/plants/       # Plant images
├── src/
│   ├── components/      # Layout, Navbar, Footer, PlantCard
│   ├── data/plants.js # Plant catalog and helpers
│   ├── pages/         # Home, Plants, PlantDetail, About
│   ├── App.jsx        # Routes
│   └── main.jsx       # Entry point
└── index.html
```

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/plants` | Catalog (search + filters) |
| `/plants/:id` | Plant detail |
| `/about` | About |

## Deploy

Build the app, then deploy the `dist` folder:

```bash
npm run build
```

Works well on [Vercel](https://vercel.com), [Netlify](https://www.netlify.com), or [GitHub Pages](https://pages.github.com) (with a `base` path in `vite.config.js` if needed).

## Adding plants

Edit `src/data/plants.js` and add a matching image under `public/plants/`.

## License

MIT — feel free to use this project for learning and portfolio purposes.
