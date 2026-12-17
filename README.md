# Brightside React starter

## Review outcome

The workspace had no existing application files, pages, API definitions, or Git repository to review. There is nothing to preserve from an earlier implementation. The starter provides a fresh layout, sample Home and About pages, a not-found route, and reusable header, footer, and page-intro components. No API integration was present to retain or rebuild.

## Technology

- React and React DOM for the UI
- Node.js and npm for the JavaScript runtime and package management
- Vite for the development server and production builds
- Tailwind CSS for utility-first styling, integrated through its Vite plugin
- React Router for client-side navigation
- HTML for the document structure and CSS for responsive styling
- Git is used for source control; this workspace has been initialized as a Git repository. The Git executable was available outside the current `PATH`.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

## Development and staging

- `npm run dev` starts the local development server using `.env.development`.
- `npm run build` creates the production build in `dist`.
- `npm run build:staging` creates a staging-mode build using `.env.staging`.
- `npm run preview:staging` previews the staging-mode build locally.

Set `VITE_API_BASE_URL` to the appropriate API endpoint for each environment before connecting API-backed pages. The staging endpoint currently uses an example domain and must be replaced with the real staging API URL. Never put secrets in `VITE_` variables; Vite exposes them to browser code.

## Routes

- `/` — Home
- `/services` — Services
- `/about` — About Brightside
- `/contact` — Contact
- Any unmatched path — Not found

## Motion system

- `src/components/PageIntro.jsx` splits the home hero headline into staggered words.
- `src/hooks/useMotionEffects.js` handles scroll reveals, pointer tilt/glow, magnetic buttons, and click ripples.
- `src/components/SignaturePath.jsx` contains the signature process path; a moving spark travels from Strategy through Design to Build and highlights each milestone.
- `src/styles.css` contains the motion styles, reduced-motion fallback, color tokens, and timing controls.

Adjust the `--motion-*` custom properties in `:root` in `src/styles.css` to change animation speed. The ambient hero gradient, floating sunrise, and orbit intentionally move slowly; interaction animations are kept under 800 ms. Change the five palette tokens (`--ink`, `--primary`, `--rose`, `--stone`, and `--mist`) to retheme the site and its glows. Scroll reveals, pointer effects, and ripples are disabled or made static when reduced motion is requested.
