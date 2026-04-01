# Project Overview

## Product

SplitEase is a mobile app for:

- splitting shared expenses across small groups
- tracking what you owe and what you are owed
- keeping a lightweight activity feed of group events
- experimenting with AI-assisted categorization and expense entry helpers

## Current App Shape

The repo is now organized around a simple local-first flow:

1. Launch into a lightweight onboarding screen.
2. Enter the main tab experience.
3. Browse balances, groups, activity, and profile data from a shared local store.
4. Optionally enable Supabase later by adding environment variables.

## Architecture

- `app/`: route-driven UI using Expo Router
- `context/ExpensesContext.tsx`: shared expense, group, and activity store
- `hooks/useExpenses.ts`: local persistence for demo data
- `hooks/useOnboarding.ts`: onboarding completion state
- `utils/supabase.ts`: optional backend client bootstrap
- `constants/data.ts`: demo fixtures used for local-first development

## AI Direction

The current AI roadmap focuses on:

- auto-categorizing expenses
- receipt analysis and extraction
- split suggestions based on context
- description suggestions

These are still product-direction notes, not fully shipped production features.

## Current Status

- Repo structure: cleaned and reduced
- Local-first app flow: restored
- Shared types and utilities: restored
- Auth: optional and intentionally lightweight for now
- Backend: optional and gated by environment variables
- Native folders: present from earlier work, but the main repo flow is managed through Expo config

## Suggested Next Work

- add expense creation and editing screens
- wire group creation into the shared store
- connect Supabase tables and invite flows behind feature flags
- replace remaining placeholder screens with production flows
