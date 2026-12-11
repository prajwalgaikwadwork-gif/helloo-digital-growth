# HELLO Digital Growth

React + Vite + TypeScript + Tailwind CSS project. The adapted hero component is at `src/components/ui/prisma-hero.tsx` and is rendered from `src/App.tsx`.

## Run locally

1. Install Node.js 20 or newer.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for production

Run `npm run build`. Vite writes the production site to `dist/`.

## shadcn/ui structure

This project includes `components.json`, the `@/*` TypeScript/Vite alias, and `src/components/ui/` as the component directory. The default shadcn-style location is `src/components/ui`, rather than a root-level `/components/ui`, because Vite resolves application source from `src/` and the `@/components/ui/*` alias keeps reusable UI components together. Keep this folder even if you add only a few components; shadcn CLI uses the configured `aliases.ui` path when adding components.

To initialize or refresh shadcn CLI metadata, run `npx shadcn@latest init` from this folder and retain the `src/components/ui` alias. To add a shadcn component later, run for example `npx shadcn@latest add button`.

## Dependencies

Runtime: `react`, `react-dom`, `framer-motion`, `lucide-react`.

Development: `vite`, `typescript`, `tailwindcss`, `postcss`, `autoprefixer`, React/Vite TypeScript types and plugin.

## Notes

- The Prisma-inspired hero has been adapted to HELLO Digital Growth's teal identity and copy. The original Prisma name and third-party video are not used.
- The hero uses CSS-built ambient visuals instead of a remote stock video, so the visual direction remains lightweight and brand-specific.
- Replace `hello@example.com` with a real business email before publishing.
- Project statuses are illustrative and should be updated as practical work is completed. Do not present demo metrics as real campaign results.
