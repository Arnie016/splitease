# Google Play Console - Release Guide

## Creating a New Release

### If you want to remake/change your release:

1. **Go to your app's Release page:**
   - Navigate to: Production → Releases (or Testing → Releases)
   - Find your current release in draft/preparation

2. **Options:**

   **Option A: Edit Current Release (if in draft)**
   - Click on the release
   - Click "Edit release"
   - Upload new AAB file
   - Update release notes
   - Save changes

   **Option B: Create New Release (Recommended)**
   - Click "+ Create new release" or "Create release"
   - Upload your new AAB file
   - Add release notes (what's new in this version)
   - Review the release
   - Click "Save" (or "Review release" then "Start rollout")

3. **Before submitting:**
   - ✅ Test your AAB file first
   - ✅ Check version code/version name
   - ✅ Write release notes
   - ✅ Review all details

## Your Current Release

Based on your URL, you're in the "prepare" stage, which means:
- You can still edit/change everything
- You haven't submitted for review yet
- You can upload a new AAB file
- You can change release notes

## Building Your AAB

Before creating the release, build your AAB:

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build production AAB
eas build --platform android --profile production
```

Then download the AAB file and upload it to Play Console.

## Release Notes Example

```
What's New:
- Brand new SplitEase expense sharing app
- Create groups and split expenses easily
- Track balances and settlements
- Clean, modern interface
- Share expenses with friends and groups
```

## Version Management

- **Version name:** 1.0.0 (shown to users)
- **Version code:** 1 (increments with each release)
- Update both in `app.json` before building
