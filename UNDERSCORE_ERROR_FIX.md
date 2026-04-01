# Fix: "Cannot contain underscore" Error

## The Issue

Clerk domains DO contain underscores (like `app_303uvaU3kGIjrr9L4zLwPar2RsO`), and Google OAuth SHOULD accept them.

## Where are you seeing this error?

### If it's in Google Cloud Console:

1. Make sure you're in the correct field:
   - Go to: **APIs & Services** → **Credentials** → Create/Edit OAuth 2.0 Client ID
   - Field: **"Authorized redirect URIs"**
   - Click **"+ ADD URI"** button
   - Paste the full URI: `https://app_303uvaU3kGIjrr9L4zLwPar2RsO.clerk.accounts.dev/v1/oauth_callback`

2. If it still shows the error:
   - Try copying the URI exactly (no extra spaces)
   - Make sure you're using `https://` not `http://`
   - Make sure there are no trailing spaces

### If it's in Clerk Dashboard:

The Clerk form should auto-fill this. If you're manually entering it:
- The field should already show the correct format
- Don't type it manually - let Clerk fill it

## Alternative: Use Clerk's Built-in Provider

If you keep getting errors, you can skip custom credentials for now:

1. In Clerk → Google OAuth setup
2. **DON'T** check "Use custom credentials"
3. **DO** check "Enable for sign-up and sign-in"
4. Click Save

This uses Clerk's built-in Google provider (no Google Cloud setup needed for testing).

## Still Having Issues?

The domain format is correct. Underscores in domains are valid for OAuth. Try:
- Refreshing the page
- Copying the URI exactly (check for hidden characters)
- Using Clerk's built-in provider instead
