# Quick Setup: Google OAuth with Existing Google Cloud Project

## Step 1: Get Your Clerk Redirect URI

Your Clerk redirect URI will be:
```
https://YOUR_CLERK_APP_DOMAIN/v1/oauth_callback
```

For example:
- If your Clerk app is `app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.dev`
- The redirect URI is: `https://app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.accounts.dev/v1/oauth_callback`

You can find your exact domain in Clerk Dashboard → Your App → Overview (look for the domain ending in `.clerk.accounts.dev`)

## Step 2: Create OAuth 2.0 Client ID in Google Cloud

1. In Google Cloud Console → Your "spliease" project
2. Go to **"APIs & Services"** → **"Credentials"**
3. Click **"+ CREATE CREDENTIALS"** → **"OAuth client ID"**
4. If you see "OAuth consent screen" warning, click "CONFIGURE CONSENT SCREEN" first:
   - User Type: **External**
   - App name: **SplitEase**
   - User support email: **your email**
   - Developer contact: **your email**
   - Click "Save and Continue" through the steps
   - Add your email as a test user
5. Back to Credentials, click **"+ CREATE CREDENTIALS"** → **"OAuth client ID"**
6. Application type: **"Web application"**
7. Name: **SplitEase**
8. **Authorized redirect URIs**: Click "+ ADD URI" and paste:
   ```
   https://YOUR_CLERK_APP.clerk.accounts.dev/v1/oauth_callback
   ```
   (Replace YOUR_CLERK_APP with your actual Clerk app domain)
9. Click **"Create"**
10. **Copy the Client ID and Client Secret** (you'll need these for Clerk)

## Step 3: Add Credentials to Clerk

1. Go to Clerk Dashboard → Your App → **"User & Authentication"** → **"Social Connections"** → **"Google"**
2. Click **"Configure Google"**
3. Check **"Use custom credentials"**
4. Paste your **Client ID**
5. Paste your **Client Secret**
6. Check **"Enable for sign-up and sign-in"**
7. Click **"Save"**

Done! Google OAuth is now configured.
