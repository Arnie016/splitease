# Quick Start: Supabase Setup for SplitEase

## 🚀 Fast Setup (5 minutes)

### 1. Run Database Schema

1. Open: https://supabase.com/dashboard/project/ijmcfhawuplnhuijnbhn/sql/new
2. Copy ALL code from `supabase/schema.sql`
3. Paste into SQL Editor
4. Click **Run** ✅

### 2. Enable Google OAuth (Optional - for later)

1. Go to: **Authentication** → **Providers** → **Google**
2. Toggle ON
3. Add Google OAuth credentials (from Google Cloud Console)
4. Redirect URI: `https://ijmcfhawuplnhuijnbhn.supabase.co/auth/v1/callback`

### 3. Environment Variables

Already added to `.env`:
```
EXPO_PUBLIC_SUPABASE_URL=https://ijmcfhawuplnhuijnbhn.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_XITbVJWqJvtjI32m-ExWMQ_bK9mJWvk
```

### 4. Test Connection

The Supabase client is ready in `utils/supabase.ts`. 

## 📋 What Gets Created

- ✅ 8 database tables (profiles, groups, expenses, etc.)
- ✅ Row Level Security (RLS) policies
- ✅ Automatic profile creation on signup
- ✅ Indexes for performance
- ✅ Triggers for timestamps

## 🔐 Your Credentials

- **Project URL**: https://ijmcfhawuplnhuijnbhn.supabase.co
- **Anon Key**: sb_publishable_XITbVJWqJvtjI32m-ExWMQ_bK9mJWvk
- **Secret Key**: Get from Dashboard → Settings → API (keep secret!)

## ✅ Next Steps

1. ✅ Schema is ready
2. ✅ Client is configured
3. ⏭️ Migrate from AsyncStorage to Supabase (next step)
4. ⏭️ Replace Clerk with Supabase Auth (optional)

## 🐛 Troubleshooting

**Schema errors?** Make sure you're running the entire SQL file, not just part of it.

**RLS blocking queries?** Check that user is authenticated and policies match your queries.

**Need help?** Check `SUPABASE_SETUP.md` for detailed instructions.




