# Setup Guide

## Local Setup

1. Copy `.env.example` to `.env`.
2. Fill in only the variables you actually need.
3. Run `npm install`.
4. Start the app with `npm run start`.

## Environment Variables

### Required for backend mode

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Optional features

```env
EXPO_PUBLIC_OPENAI_API_KEY=sk-your_openai_api_key_here
EXPO_PUBLIC_ELEVENLABS_API_KEY=your_elevenlabs_api_key
EXPO_PUBLIC_ELEVENLABS_AGENT_ID=your_elevenlabs_agent_id
EXPO_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
EXPO_PUBLIC_SUPPORT_EMAIL=support@yourdomain.com
```

## Auth Strategy

The repo is intentionally local-first right now.

- Without Supabase credentials, the app still works in demo mode.
- With Supabase credentials present, the client becomes available for future auth and sync flows.
- Old Clerk-specific notes were removed because they were fragmented, stale, and too account-specific for a shared repo.

## Supabase Notes

If you want to connect the app to a real backend:

1. Create the Supabase project.
2. Add the two public environment variables above.
3. Create your schema and policies.
4. Wire individual app flows one by one instead of trying to migrate everything at once.

## Useful Commands

```bash
npm run start
npm run android
npm run ios
npm run web
npm run typecheck
npm run qa:daily
```

## Deep Link Checks

```bash
adb shell am start -a android.intent.action.VIEW -d "splitease://group/invite/{token}"
xcrun simctl openurl booted "splitease://group/invite/{token}"
```

## Repo QA Script

`npm run qa:daily` writes a small health report under `reports/daily/` with checks for:

- core app files
- docs structure
- optional typecheck status

## Troubleshooting

- If Expo Router fails to resolve routes, make sure `app.json` and `index.js` are both present.
- If TypeScript paths fail, check `tsconfig.json` path aliases.
- If Supabase is not configured, auth screens intentionally fall back to local mode.
