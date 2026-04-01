# Find the CORRECT Clerk Key

You're looking at the **"Legacy JWT verification key"** - that's the WRONG one!

## What You Need:

You need the **"Publishable key"** - it's a different key on the same page.

## Where to Find It:

On the **API Keys** page in Clerk Dashboard, look for:

1. **"Publishable key"** section (NOT "Legacy JWT verification key")
2. It should say: "This key should be used in your frontend code"
3. The key starts with `pk_live_` or `pk_test_`
4. It's a LONG string (usually 100+ characters)

OR look for the **"Quick copy"** button at the TOP of the API Keys page - it shows:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxxxxx...
```
Copy the value after the `=` sign - that's the FULL publishable key.

The key you showed (`pk_live_LmNsZXJrLmFjY291bnRzLmRldiQ`) is way too short - it's only 35 characters. The real key should be MUCH longer.
