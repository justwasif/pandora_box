# PackQ — Interactive Prototype

A frontend-only, click-through prototype of **PackQ**, a packaging-design SaaS studio.
Dark-navy workspace, single electric-blue accent (`#2563eb`), Inter type, an
AI agent ("PackQ AI"), and the **PUREVÉ** example luxury-soap brand.

Flow: **Box Selection → 3D Editor (AI morph) → Dieline (AI design) → 3D Preview**.

The 3D surfaces are intentionally **photographic** (cropped reference renders), matching
the source design system — there is no live Three.js. No backend; every interaction is scripted.

## Run locally

```bash
npm install
npm run dev        # dev server (http://localhost:5173)
npm run build      # production build -> dist/
npm run preview    # serve the production build
```

## Deploy (Vercel)

This is a static Vite SPA. On Vercel, import the repo and accept the auto-detected
**Vite** preset, or rely on the committed [`vercel.json`](vercel.json):

- Build command: `npm run build`
- Output directory: `dist`
- SPA rewrite: all routes → `/index.html`

No environment variables are required.

Tip: `?screen=editor` · `?screen=dieline` · `?screen=preview` deep-link straight to a state.

## Structure

```
index.html              Vite entry (app-shell layout + scripted-animation keyframes)
vite.config.js          Vite + @vitejs/plugin-react
vercel.json             Vercel (Vite preset + SPA rewrite)
public/assets/          logos (svg) + box/dieline/soap mockups (png)
src/
  main.jsx              entry: wires globals -> tokens -> DS -> screens, renders <App/>
  globals.js            exposes window.React/ReactDOM for the screen modules
  styles.css            @imports the design tokens
  tokens/*.css          colors, typography, spacing, effects, fonts
  ds/                   design-system components (Button, BoxCard, NavItem, ...)
    index.js            assembles them into window.PackQDesignSystem_f54bd0
  screens/              Sidebar, BoxSelection, Editor3D, DielineEditor, Preview3D,
                        AgentPanel, icons  (self-register on window.*)
```

## Notes

This project was assembled from the **PackQ Design System** export (`PackQ Design System.zip`)
and the build spec in [`agent.md`](agent.md). The design system's screens were authored
against a UMD/Babel browser prototype that read components from the `window.*` namespace;
the conversion preserves that exact runtime contract (so the screens are byte-faithful) while
bundling everything with Vite for a clean, deployable build. Source reference imagery lives in
[`assets/`](assets/).
