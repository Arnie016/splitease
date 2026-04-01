# How to Get Your Clerk Publishable Key

## Option 1: Use an Existing App

1. Go to https://dashboard.clerk.com/apps
2. Click on one of your apps (e.g., "clerk-lime-yacht" or "clerk-indigo-door")
3. In the left sidebar, click on **"API Keys"**
4. Copy the **"Publishable key"** (starts with `pk_test_` or `pk_live_`)

## Option 2: Create a New App for SplitEase (Recommended)

1. Go to https://dashboard.clerk.com/apps
2. Click **"+ Create application"** button
3. Fill in:
   - **Application name**: SplitEase
   - Choose authentication methods
4. After creation, go to **"API Keys"** in the sidebar
5. Copy the **"Publishable key"**

## Add the Key to Your App

Once you have the key, edit `app.json` and add it:

```json
{
  "expo": {
    "extra": {
      "clerkPublishableKey": "pk_test_YOUR_KEY_HERE"
    }
  }
}
```

Or create a `.env` file in the project root:
```
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_YOUR_KEY_HERE
```

## Enable Google OAuth

After adding the key:

1. In Clerk Dashboard → Your App → **"User & Authentication"** → **"Social Connections"**
2. Click on **"Google"** and enable it
3. Follow the setup instructions to configure Google OAuth credentials
4. Add redirect URLs:
   - `split-ease://oauth-callback`
   - `split-ease://oauth-callback-complete`
