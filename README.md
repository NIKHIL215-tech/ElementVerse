# ElementVerse

An interactive periodic table built with React, Three.js, and Tailwind CSS. Every element floats with a colour-cycling glow and links to a full detail page with a live 3D Bohr model, trend explorer, quiz engine, and more.

**Live → [periodic-table-edu.vercel.app](https://periodic-table-edu.vercel.app)**

---

## Features

- **Interactive Periodic Table** — colour-coded by category with heatmap overlays (electronegativity, atomic radius, ionisation energy, density, and more)
- **Floating glow animation** — each cell levitates and pulses through a rainbow glow, staggered so the whole table ripples like a wave
- **Element detail pages** — physical & chemical properties, hazard info, known compounds, and citations
- **3D Bohr Model** — real-time Three.js orbital viewer per element
- **Trend Explorer** — D3-powered charts comparing any two properties across all 118 elements
- **Quiz Engine** — flashcard-style quiz with score tracking
- **Compare mode** — pick up to 4 elements and view side-by-side stats
- **Educator tools** — printable cards and blank worksheets for classroom use
- **Command palette** — `Ctrl+K` / `⌘K` fuzzy search across all elements
- **PWA** — installable, works offline, service-worker caching for PubChem API calls

---

## Tech Stack

| Layer | Library |
|---|---|
| UI | React 18, TypeScript, Tailwind CSS |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| Charts | D3 v7 |
| Routing | React Router v6 |
| State | Zustand |
| Data fetching | TanStack Query v5 + PubChem REST API |
| Animations | Framer Motion + CSS keyframes |
| Build | Vite 5, PWA plugin |
| Deploy | Vercel |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── PeriodicTable/   # Table grid + element cells
│   ├── ElementPage/     # Detail page panels
│   ├── ThreeD/          # Bohr model viewer
│   ├── TrendExplorer/   # D3 trend charts
│   ├── Quiz/            # Quiz engine
│   ├── Compare/         # Compare panel
│   ├── Educator/        # Print tools
│   ├── Search/          # Command palette
│   └── UI/              # Shared primitives
├── data/
│   └── elements.json    # 118 elements with full property set
├── hooks/               # Custom React hooks
├── pages/               # Route-level page components
├── store/               # Zustand store
├── types/               # TypeScript interfaces
└── utils/               # Helpers (formatting, layout, electron config)
```

---

## License

MIT
