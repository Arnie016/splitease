# Release Guide

## Current Readiness

The repo is currently best suited for private development and internal testing.

- local-first UI flow is present
- managed Expo config is restored
- documentation is consolidated
- backend and production auth are still incomplete

## Before Publishing

### Product

- finish expense creation and editing flows
- confirm group management behavior
- verify activity and balance calculations against real data

### Assets

- add a proper app icon
- add a splash image
- confirm the favicon and brand assets match the final palette

### Build

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile production
```

### Validation

- test on a real device
- verify navigation, onboarding, and local persistence
- verify optional backend mode with real environment variables

## Play Store Notes

- package name target: `com.arnaz.split`
- start with internal testing before production rollout
- write short release notes that focus on user-facing improvements

## Brand Direction

Current visual direction:

- green primary palette
- calm utility-first look
- lightweight wallet and finance iconography

Keep release assets consistent with the app colors defined in `constants/Colors.ts`.
