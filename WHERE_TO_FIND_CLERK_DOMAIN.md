# Where to Find Your Clerk App Domain

## Method 1: In the URL Bar (Easiest)

1. Go to https://dashboard.clerk.com/apps
2. Click on one of your apps (e.g., "clerk-lime-yacht" or "clerk-indigo-door")
3. Look at your browser's **URL bar** - you'll see something like:
   ```
   https://dashboard.clerk.com/apps/app_303uvaU3kGIjrr9L4zLwPar2RsO/...
   ```
   The part `app_303uvaU3kGIjrr9L4zLwPar2RsO` is your app ID.

4. Your full domain will be: `app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.accounts.dev`

## Method 2: In App Settings

1. Go to your Clerk app dashboard
2. Click on **"Settings"** or **"Configure"** in the left sidebar
3. Look for:
   - **"Frontend API"** - shows your domain
   - **"Domain"** section
   - **"API Keys"** - sometimes shows the domain

## Method 3: API Keys Page

1. Go to your Clerk app
2. Click **"API Keys"** in the left sidebar
3. Look at the page - it might show your app domain/URL

## What It Looks Like

Your app domain will be in this format:
- `app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.accounts.dev`
- `app_303twwzYV3JWMNwAak3E8PL46jh.clerk.accounts.dev`

The format is: `app_[LONG_STRING].clerk.accounts.dev`

## Quick Tip

If you see your app ID in the URL (like `app_303uvaU3kGIjrr9L4zLwPar2RsO`), just add `.clerk.accounts.dev` to the end:
- App ID: `app_303uvaU3kGIjrr9L4zLwPar2RsO`
- Full Domain: `app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.accounts.dev`
