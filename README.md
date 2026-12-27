# grela.dev

Personal portfolio and technical case studies of Szczepan Grela — Software Engineer focusing on backend systems in C#/.NET and Python, process automation, and practical ML integrations.

Built with Vite, React 18, self-hosted typography (Inter Tight & JetBrains Mono), and styled using custom OKLCH design tokens with accessibility and motion controls.

## Features

- **Static Production Site**: Pure static compilation via Vite, zero runtime Babel, zero CDN runtime dependencies.
- **Bilingual (PL / EN)**: Interactive language toggle with layout stability and responsive text balancing.
- **Theme Support**: Dark and light modes using OKLCH tokens and native pointer behavior.
- **Faceted Project Filter**: Real-time multi-dimensional project filtering by domain, language, framework, and tool with dynamic zero-result dimming.
- **Interactive Deep Linking**: In-app hash routing (`#project-:id`) with fallback for invalid or missing project IDs.
- **Accessible & Motion-Safe**: WCAG AA color contrast, visible focus rings (`:focus-visible`), and `@media (prefers-reduced-motion)` suppression.

## Development

```bash
# Install locked dependencies
npm ci

# Start local development server
npm run dev

# Run unit and component test suite
npm test

# Run ESLint
npm run lint

# Compile static production bundle
npm run build

# Preview production build locally
npm run preview
```

## Architecture

- `src/data/`: Structured source of truth for projects, skills, experience, and multilingual copy.
- `src/context/`: Global application state (`AppContext`) for language, theme, and faceted filter selection.
- `src/components/`: Modular React components divided into layout, sections, filters, common widgets, and case study views.
- `src/styles/`: Theme tokens, bundled typography, responsive grid breakpoints, and motion accessibility.

## License

MIT License. Designed and maintained by Szczepan Grela.

## Build, browser checks and publishing

Run `npm ci`, `npm run lint`, `npm test` and `npm run build`.
For a local browser check, install Chromium and Firefox with
`npx playwright install chromium firefox`, then run `npm run test:browser`.
The browser check uses the compiled site on loopback.

Run `npm run capture:previews` to refresh the previews from the public demos.
The capture uses anonymous Chromium sessions and leaves the previous local
image in place if a demo is unavailable. The manual portfolio workflow runs
the same capture before building and testing its artifact.

The **Portfolio** workflow qualifies the build on pull requests and on `main`.
A manual run on `main` publishes that run's qualified asset bundle through the
`production` GitHub environment. Set the environment variables
`PAGES_PROJECT` and `CLOUDFLARE_ACCOUNT_ID` and the environment secret
`CLOUDFLARE_API_TOKEN`. Use the intended existing Cloudflare Pages project or
create a Direct Upload project with `main` as its production branch. Limit the
token to Cloudflare Pages Edit for the selected account. The workflow checks the
source SHA at `/revision.json` after publication.

Verify the `.pages.dev` site before attaching any custom domain. Please keep
existing mail records in place. After attaching `grela.dev`, check the home page,
a project from its direct URL and `/revision.json` on the new domain. Previous
production bundles can be restored in the Cloudflare Pages dashboard.
