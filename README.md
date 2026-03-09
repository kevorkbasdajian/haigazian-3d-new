# Haigazian 3D Campus Orientation

Haigazian 3D Campus Orientation is a Babylon.js and TypeScript web experience for exploring parts of the Haigazian University campus through photodomes, directional arrows, and a minimap-driven navigation flow.

This project started as a student-built university project and is now being prepared as an open-source repository that future students can improve, maintain, and learn from.

## Why this project exists

Incoming students often arrive on campus without a strong mental map of the buildings, pathways, and key locations they need on their first days.

This project aims to make orientation easier by offering:

- a visual campus exploration experience
- quick navigation through connected 360-degree scenes
- a minimap for building selection and fast travel
- a practical, real-world open-source project for student contributors

## Current features

- Photodome navigation between campus locations
- Clickable 3D arrow transitions
- Minimap overlay with building hotspots
- Loader overlay and mobile-aware minimap behavior
- Elevator UI flow for floor-based navigation

## Tech stack

- `TypeScript`
- `Vite`
- `Babylon.js`
- `HTML` and `CSS`
- `npm`

## Getting started

### Prerequisites

- Node.js 20.19+
- npm 9+

### Installation

```bash
npm install
```

### Local development

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

### Production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Usage

- Drag on the main scene to look around the current photodome.
- Click arrows to move between connected locations.
- Open and interact with the minimap to explore buildings.
- Use the elevator overlay where available to switch floors.

## Project structure

- `index.html` - the app shell and required DOM elements
- `public/` - static images, textures, and campus assets
- `src/main.ts` - application bootstrap
- `src/myBabylonScene.ts` - Babylon scene setup and photodome wiring
- `src/photodomes/` - arrow, photodome, and minimap logic
- `src/buildings/` - older procedural building helpers and experiments
- `src/models/` - shared interfaces
- `AGENTS.md` - repository guidance for coding agents

## Build and verification

- `npm run build` - full typecheck and production bundle build
- `npx tsc --noEmit` - fast typecheck only

At the moment there is no dedicated lint script and no automated test runner configured.

## Open-source status

This repository is being actively prepared for long-term public maintenance.

Near-term priorities include:

- contributor documentation
- CI automation
- dependency upgrades
- scene/config cleanup
- better separation between app state and scene wiring

## Contributing

Contributions are welcome.

See `CONTRIBUTING.md` for setup and contribution expectations.

Contributors should:

- open an issue before large changes
- keep pull requests focused and easy to review
- preserve existing asset paths and DOM ids unless the change is intentional
- run `npm run build` before submitting changes

If you are a Haigazian student contributor, this project is intended to be a practical place to learn TypeScript, frontend architecture, 3D interaction, debugging, and open-source collaboration.

## Assets and rights

Code in this repository is released under the MIT License.

Campus photos, branding, maps, and other visual assets are documented separately in `ASSETS.md`. Unless explicitly stated otherwise, do not assume those assets are generally reusable outside this project.

## License

This repository's source code is licensed under the MIT License. See `LICENSE`.
