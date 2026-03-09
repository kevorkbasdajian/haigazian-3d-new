# AGENTS.md

## Purpose

- This repository is a Vite + TypeScript frontend for a Babylon.js-based 3D campus orientation experience.
- Agents should prefer small, targeted changes that preserve existing scene behavior, asset paths, and DOM ids.
- The codebase is currently lightweight and does not have a formal lint or test harness.

## Current Tooling Snapshot

- Package manager: `npm` (`package-lock.json` is present).
- App bundler/dev server: `vite`.
- Language: TypeScript with ES modules.
- Rendering stack: `@babylonjs/core`, `babylonjs`, `@babylonjs/loaders`, `babylonjs-loaders`.
- Type checking is enforced through `tsc` in the build pipeline.

## Repo-Specific Instruction Files

- `AGENTS.md`: this file is the only agent-instruction file currently present in the repo.
- `.cursor/rules/`: not present at time of analysis.
- `.cursorrules`: not present at time of analysis.
- `.github/copilot-instructions.md`: not present at time of analysis.
- If any of those files are added later, treat them as higher-priority repo guidance and merge their rules into your plan.

## Key Paths

- `src/main.ts`: app entry point.
- `src/myBabylonScene.ts`: main Babylon scene setup and photodome graph wiring.
- `src/photodomes/`: photodome, arrow, minimap, and related navigation logic.
- `src/buildings/`: procedural mesh-building helpers.
- `src/models/`: shared interfaces.
- `src/style.css`: app styling.
- `public/`: static assets referenced by absolute paths such as `/map.png` and `/textures/arrowTexture.png`.

## Install And Run Commands

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build production bundle: `npm run build`
- Preview production build locally: `npm run preview`

## Build, Lint, Typecheck, And Test Commands

- `npm run build`
  - Runs `tsc && vite build`.
  - This is the main verification command and currently the closest thing to CI.
- `npx tsc --noEmit`
  - Useful when you only want TypeScript validation without producing a bundle.
  - Equivalent to the typecheck portion of the build.
- Lint command: none configured.
  - There is no `lint` script in `package.json`.
  - There is no ESLint, Biome, or Prettier config checked into the repo.
- Test command: none configured.
  - No Vitest, Jest, Playwright, Cypress, or other test config is present.

## Single-Test Guidance

- There is currently no test runner configured, so there is no supported "run one test" command yet.
- Do not invent `npm test`, `vitest`, or `jest` commands in automation unless you first add that tooling.
- If you add a test framework in the future, also add a single-test example here.
- Until then, use the smallest safe verification loop available:
  - `npx tsc --noEmit` for fast type validation.
  - `npm run build` for full compile + bundle validation.
  - Manual browser verification via `npm run dev` for scene, minimap, and interaction changes.

## Verified Command Behavior

- `npm run build` succeeds in the current repo state.
- The build emits a large-chunk warning from Vite/Rollup, but it does not fail the build.
- Treat bundle-size warnings as informational unless the task explicitly targets performance or build limits.

## TypeScript Compiler Rules

- `strict: true` is enabled.
- `noUnusedLocals: true` is enabled.
- `noUnusedParameters: true` is enabled.
- `noFallthroughCasesInSwitch: true` is enabled.
- `moduleResolution: bundler` is enabled.
- `allowImportingTsExtensions: true` is enabled.
- `noEmit: true` is enabled in `tsconfig.json`; emitted files come from Vite during build.

## Import Conventions

- Use ES module imports only.
- Prefer existing package style for Babylon imports within the file you are editing.
  - Many files use `import * as BABYLON from '@babylonjs/core'`.
  - Some older files use `import * as BABYLON from 'babylonjs'` and side-effect loader imports.
- When touching a file, avoid unrelated import churn unless you are intentionally normalizing it.
- Keep imports grouped at the top of the file.
- Put side-effect imports after value imports when possible, for example CSS or loader registration imports.
- Follow the repo's current relative-import pattern for local modules.
- `.ts` extensions are allowed, but usage is inconsistent; prefer matching the surrounding file.

## Formatting Conventions

- There is no enforced formatter config, so match the surrounding file before making broad changes.
- Use semicolons consistently.
- Prefer single quotes for strings; this is the dominant style.
- Use trailing commas only where they already exist nearby; do not reformat whole files just to add or remove them.
- Prefer one statement per line.
- Keep long Babylon constructor calls readable by splitting arguments across lines.
- Preserve existing line endings and avoid whitespace-only edits.

## Naming Conventions

- Classes and interfaces: `PascalCase`.
- Functions and methods: `camelCase`.
- Local variables and parameters: `camelCase`.
- Constants: existing code uses both `camelCase` and `PascalCase`; prefer `UPPER_SNAKE_CASE` only for truly global constants if you introduce new standalone constants, otherwise match local conventions.
- File names are mixed today:
  - scene-style classes often use `camelCase` or `PascalCase` file names such as `myBabylonScene.ts` and `BigMapScene.ts`.
  - model files use dotted suffixes such as `building.model.ts`.
- For new files, prefer descriptive names that match nearby peers instead of forcing a new naming scheme repo-wide.

## Type Usage Guidelines

- Prefer explicit types on public class fields, method parameters, and return values.
- Let TypeScript infer obvious local variable types when readability is not harmed.
- Avoid `any` in new code.
- Avoid `@ts-ignore` in new code.
- If a DOM lookup is required, prefer narrowing with guards over relying on non-null assertions.
- If you must use a non-null assertion (`!`), keep it limited to elements that are guaranteed by `index.html` and existing app structure.
- Reuse existing interfaces from `src/models/` when they fit.
- Prefer typed Babylon entities like `BABYLON.Scene`, `BABYLON.Mesh`, and `BABYLON.Vector3` instead of loose object shapes.

## Error Handling Guidelines

- Fail early on missing required DOM nodes, canvases, or assets when the app cannot function without them.
- Prefer simple guard clauses over deeply nested conditionals.
- Do not silently swallow errors.
- For asset loading and scene wiring changes, preserve the current happy-path UX and add minimal defensive checks where failure is realistic.
- Avoid noisy `console.log` statements in committed code unless they provide intentional operational value.
- If you introduce async flows, handle rejected promises explicitly.

## DOM And UI Rules

- This app relies on hard-coded DOM ids such as `canvas`, `mini-map`, `loader`, `tooltip`, and elevator controls.
- Before renaming ids or changing element assumptions, search for all references across TypeScript, HTML, and CSS.
- Keep mobile behavior intact when editing minimap or overlay logic; existing code has separate branches for `window.innerWidth > 768`.
- Preserve absolute asset URLs served from `public/` unless you are intentionally migrating asset handling.

## Babylon.js And Scene Rules

- Preserve the active photodome transition flow unless the task explicitly changes navigation behavior.
- Be careful with `setEnabled`, pointer observables, and action managers; regressions can break navigation even when the app still builds.
- Keep render-loop and resize handling lightweight.
- Reuse existing scene, camera, and material instances where practical instead of recreating them on every interaction.
- Avoid broad architectural rewrites unless the task requires them.

## Change Strategy For Agents

- Prefer surgical edits over repo-wide cleanup.
- The codebase has some inconsistent formatting and import patterns; do not "fix" all of them unless requested.
- If you improve one area, keep the change tightly scoped and explain any local convention shifts.
- When adding new commands or tooling, update `package.json` and this file together.
- When adding tests or linting, document both full-suite and single-test commands here.

## Recommended Verification By Change Type

- Type-only or refactor-only changes: `npx tsc --noEmit`
- Runtime or rendering changes: `npm run build` and manual browser check with `npm run dev`
- Asset-path or UI-overlay changes: `npm run build` plus manual click-through of photodomes/minimap flows
- New tooling changes: run the new command and keep existing `npm run build` green

## What Not To Assume

- Do not assume a lint script exists.
- Do not assume a test framework exists.
- Do not assume file naming is fully standardized.
- Do not assume Babylon imports are yet unified on one package entry point.
- Do not assume commented-out debug code is safe to remove unless it is part of your task.

## Quick Agent Checklist

- Read nearby files before editing.
- Match local import and formatting style.
- Keep types strict and avoid new `any` or `@ts-ignore` usage.
- Preserve DOM ids, asset paths, and interaction wiring.
- Run `npx tsc --noEmit` or `npm run build` depending on scope.
- Update this file if you add linting, testing, or other workflow commands.
