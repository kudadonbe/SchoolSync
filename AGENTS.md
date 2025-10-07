# Repository Guidelines

## Project Structure & Module Organization
SchoolSync is a Vue 3 + TypeScript app rooted in `src/`. Use `src/components/` for domain UI, `src/views/` for routed layouts, `src/stores/` for Pinia state, `src/services/` for Firebase and IndexedDB orchestration, and `src/tools/` for developer dashboards (`DEVELOPMENT_ACCESS` required). Keep shared types in `src/types/`, utilities in `src/utils/`, config in `config/`, assets under `public/` or `src/assets/`, docs in `docs/`, scripts in `scripts/`, and production output in `dist/`.

## Build, Test, and Development Commands
- `pnpm dev` — start the Vite dev server.
- `pnpm build` — run type-checking then emit the production build in `dist/`.
- `pnpm preview` — serve the built app locally for smoke tests.
- `pnpm type-check` — run `vue-tsc` in strict mode; add `--watch` while iterating.
- `pnpm lint` — run ESLint with project rules before pushing changes.
- `pnpm format` — apply Prettier to `src/`.
- `pnpm fire:kd` (or `fire:gs97`, `fire:legacy`) — build then deploy to the named Firebase target once the CLI is authenticated.

## Coding Style & Naming Conventions
Follow `PROJECT_STYLE_GUIDE.md` plus ESLint/Prettier outputs. Author Vue components with `<script setup lang="ts">`, strict typing, and Tailwind classes that cover dark mode. Component files use PascalCase (`AttendancePanel.vue`); composables start with `use` (`useAttendance.ts`); Pinia stores end in `Store`. Avoid `any`, unused imports, and direct Headless UI usage in views—prefer wrappers under `src/tools/components/`. Use “Dashboard,” never “Portal,” and do not introduce emojis.

## Testing Guidelines
No dedicated unit test runner ships yet; treat `pnpm type-check`, `pnpm lint`, and `pnpm build` as gating checks. Exercise critical paths through the developer tools in `src/tools/` (for example `src/tools/debug/testIndexedDB.ts`) and record manual test notes in your PR. When adding automated tests, colocate them with the feature module and name files `*.test.ts` for future integration.

## Commit & Pull Request Guidelines
Use Conventional Commit prefixes already in the log (`feat:`, `fix:`, `docs:`) with imperative, lower-case summaries (`feat: add attendance reconciliation report`). Group related changes per commit and keep subject lines under 72 characters. Pull requests should outline scope, list executed checks, and attach UI visuals when relevant. Link issues via `Closes #id`, confirm style-guide compliance, and open reviews after rebasing onto `main` and rerunning the scripts above.

## Agent Onboarding & References
Announce compliance with `.ai-instructions`, then read `PROJECT_STYLE_GUIDE.md`, `CONTRIBUTING.md`, and `README.md` to stay aligned with project norms. Follow the icon hierarchy, Layout-View-Component pattern, and dashboard terminology mandates; flag exceptions in your PR.
