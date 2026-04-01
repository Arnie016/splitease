# Quick Test Commands

## Start App
```bash
npm start
```

## Test Deep Link (Android)
```bash
# Replace {token} with actual token
adb shell am start -a android.intent.action.VIEW -d "splitease://group/invite/{token}"
```

## Test Deep Link (iOS Simulator)
```bash
# Replace {token} with actual token
xcrun simctl openurl booted "splitease://group/invite/{token}"
```

## Check Supabase RPC Functions
```sql
-- Run in Supabase SQL Editor
SELECT routine_name 
FROM information_schema.routines 
WHERE routine_schema = 'public' 
AND routine_name LIKE '%invite%';
```

## Verify Tables Exist
```sql
-- Run in Supabase SQL Editor
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('group_invites', 'groups', 'group_members');
```

## Test Invite Generation (SQL)
```sql
-- Replace {group_id} and {user_id} with actual IDs
SELECT create_group_invite('{group_id}'::uuid);
```

## Test Invite Preview (SQL)
```sql
-- Replace {token} with actual token from create_group_invite
SELECT * FROM preview_group_invite('{token}');
```

## Test Invite Acceptance (SQL)
```sql
-- Replace {token} with actual token
SELECT accept_group_invite('{token}');
```
