# How to Find Your Clerk App Domain

## Steps:

1. Go to Clerk Dashboard: https://dashboard.clerk.com/apps
2. Click on your Clerk app (the one you want to use for SplitEase)
3. Look at the **URL bar** or **app overview** - you'll see your app domain

Your app domain will look like one of these:
- `app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.accounts.dev`
- `app_303twwzYV3JWMNwAak3E8PL46jh.clerk.accounts.dev`

## Construct Your Redirect URI:

Take your app domain (e.g., `app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.accounts.dev`) and add `/v1/oauth_callback`:

**Full Redirect URI:**
```
https://app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.accounts.dev/v1/oauth_callback
```

(Replace with YOUR actual app domain)

## Quick Check:

You can also find it in Clerk Dashboard → Your App → **"Settings"** → Look for "Frontend API" or "Domain"
