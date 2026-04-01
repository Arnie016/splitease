# SplitEase

SplitEase is a local-first Expo and React Native app for splitting shared expenses, tracking balances, and managing lightweight group spending flows.

## What Changed

This repo was cleaned up to make it easier to navigate and safer to extend:

- docs were consolidated into a small `docs/` directory
- broken Expo Router paths were replaced with a coherent local-first app flow
- missing hooks, theme utilities, types, and shared state were restored
- noisy account-specific notes were removed from the repo root

## Repo Structure

- `app/`: Expo Router screens and layouts
- `components/`: shared UI components
- `constants/`: theme tokens and demo data
- `context/`: shared app state providers
- `docs/`: setup, product, and release documentation
- `hooks/`: reusable app hooks
- `scripts/`: repo automation helpers
- `types/`: shared TypeScript models
- `utils/`: service clients and theme helpers

## Commands

```bash
npm install
npm run start
npm run typecheck
npm run qa:daily
```

## Documentation

- `docs/PROJECT.md`: product scope, architecture, and current status
- `docs/SETUP.md`: local setup, environment variables, auth approach, and test commands
- `docs/RELEASE.md`: release checklist, store prep, and packaging notes

## Notes

- The app works in local-first mode even without backend credentials.
- Supabase is optional and only activates when its environment variables are present.
