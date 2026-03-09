# Contributing to Haigazian 3D Campus Orientation

Thanks for your interest in contributing.

This project is maintained by the original student creators and is intended to
grow into a long-term Haigazian University open-source project that future
students can improve and learn from.

## Before you start

- Read `README.md` for project context and setup.
- Read `AGENTS.md` for repository-specific coding guidance.
- For large changes, open an issue first so maintainers can help scope the
  work.
- Keep pull requests focused. Small, reviewable changes are preferred.

## Development setup

1. Install Node.js `20.19+`.
2. Clone the repository.
3. Install dependencies:

```bash
npm install
```

4. Start the local dev server:

```bash
npm run dev
```

## Verification

Before opening a pull request, run:

```bash
npm run build
```

This runs TypeScript checking and the production Vite build.

You can also run a faster type-only check with:

```bash
npx tsc --noEmit
```

## Contribution guidelines

- Preserve existing DOM ids unless a change intentionally updates all related
  references.
- Preserve asset paths in `public/` unless the task explicitly changes them.
- Prefer small, surgical changes over repo-wide cleanup.
- Match the surrounding TypeScript style and Babylon import style in the file
  you are editing.
- Avoid introducing new `any` usage or `@ts-ignore` unless there is a strong
  reason.
- If you touch scene transitions or minimap behavior, test the flow manually in
  the browser.

## Good first contribution areas

- documentation improvements
- accessibility fixes
- mobile UI polish
- TypeScript safety improvements
- scene/config refactors with maintainer guidance
- contributor onboarding materials

## Pull request expectations

- Explain what changed and why.
- Link the relevant issue when possible.
- Include screenshots or a short video for visible UI changes.
- Mention any manual test steps you performed.

## Communication

If you are unsure whether an idea fits the roadmap, open an issue first. We are
happy to help shape contributions into something mergeable and useful.
