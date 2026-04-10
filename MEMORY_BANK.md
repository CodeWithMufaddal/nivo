# Project Memory Bank

Updated: 2026-04-10

## Project Intent

This repo is a practice project to learn Server-Driven UI (SDUI) with a phased approach:

1. Backend API (Node.js) for business/data.
2. BFF layer (Node.js) that converts data into SDUI JSON schema.
3. React Native app that renders UI from schema.

Current repo scope is only phase 3 (React Native renderer app), with mock schema/data in-app.

## Repository Scope (What Exists Here)

Top-level structure:

- `src/`: SDUI runtime and app code.
- `android/`, `ios/`: default React Native native projects.
- `__tests__/`: Jest test folder.
- Root config files: `package.json`, `tsconfig.json`, `babel.config.js`, `metro.config.js`, `jest.config.js`, etc.

No separate backend API or BFF service folders are present in this workspace right now.

## App Architecture

Entry flow:

- `index.js` registers `src/App.tsx`.
- `src/App.tsx` stores `screen` state (`home`/`profile`) and switches schema between `homeScreen` and `profileScreen`.
- Actions from rendered components are handled in `handleAction`; only `navigate` is supported currently.

Screen wrapper:

- `src/screens/DynamicScreen.tsx` receives a `screen` schema and `onAction`.
- It defines local hardcoded `screenData` (auth/user/hobby/addresses) and calls `renderComponent` for each schema node.

## SDUI Runtime

Types:

- `src/sdui/types.ts` defines:
  - `SDUIScreen`
  - Components: `text`, `button`, `container`, `forEach`
  - Conditions: `when` with `equals` or `exists`
  - Action: `navigate`

Renderer:

- `src/sdui/renderer.tsx`
  - `shouldRender`: handles `when` checks
  - `resolveValue`: resolves `{{path.to.value}}` placeholders from context
  - `renderComponent`: dispatches to primitive blocks and expands `forEach`

Schema payloads:

- `src/sdui/mockScreens.ts` contains `homeScreen` and `profileScreen`.
- Demonstrates:
  - conditional sections
  - interpolation (`Hello, {{user.name}}`)
  - list rendering (`forEach` over `hobby` and `addresses`)
  - stack/screen-scope overlay concept (bottom-right FAB-like button)

UI primitives:

- `src/sdui-components/TextBlock.tsx`
- `src/sdui-components/ButtonBlock.tsx`
- `src/sdui-components/ContainerBlock.tsx`

`ContainerBlock` supports `column`, `row`, `stack` layout and `scope`/`align` logic for overlay positioning.

## Data Model Used Today (Mock)

`DynamicScreen.tsx` hardcoded `screenData` includes:

- `isLoggedIn` boolean
- `user` object
- `hobby` array
- `hasAddresses` boolean
- `addresses` array
- `showAddAddressCTA` boolean (currently unused by schema)

## Known Constraints / Gaps

1. Backend/BFF integration not wired yet.
2. Schema and data are mocked locally inside the app.
3. `onAction` in `DynamicScreen` uses `any` instead of `SDUIAction`.
4. `when.exists` and `forEach.collection` are top-level key lookups only.
5. `ContainerBlock` row style still has visible debug border.
6. Naming mismatch: `hobby` key stores an array (plural semantics).
7. Auth CTA labels in `homeScreen` are logically inverted placeholders:
   - shows `Go to Profile` when logged out
   - shows `Login` when logged in

## Test/Tooling Baseline

Test command:

- `npm test -- --watch=false` currently fails.

Current root cause:

- `__tests__/App.test.tsx` imports `../App`.
- On this Windows setup, that resolves to `app.json` (case-insensitive path), so React receives an object instead of a component.
- Correct import should target `src/App` explicitly.

Tooling:

- RN `0.83.1`, React `19.2.0`, TypeScript enabled.
- ESLint + Prettier configured with default RN presets.

## How This Maps To The 3-Layer SDUI Goal

Current status:

- Layer 1 (Backend API): not in this repo.
- Layer 2 (BFF schema provider): not in this repo.
- Layer 3 (RN renderer): implemented as learning sandbox with mock schema/data.

Expected next integration shape:

1. `DynamicScreen` should fetch/receive schema + data model from BFF instead of hardcoded constants.
2. App should support loading/error/empty states around schema fetch.
3. Renderer contract (`types.ts`) becomes shared/stable across BFF and app.
4. Add schema validation and renderer tests before scaling component types.

## Working Rules For Future Changes

- Keep changes educational and explicit (this is a learning project).
- Prefer simple schema evolution over heavy abstraction.
- Strengthen renderer behavior with tests before API complexity.
- Preserve separation of concerns:
  - schema definition
  - renderer engine
  - primitive UI blocks
  - data fetching/injection
