# SplitEase - Google Play Publish Checklist

## ✅ Completed
- [x] App structure created
- [x] Home screen with balance, quick actions, recent activity
- [x] Groups screen
- [x] Activity screen  
- [x] Profile screen
- [x] Tab navigation (Home, Groups, Activity, Profile)
- [x] Package name: com.arnaz.split (matches Play Console)
- [x] EAS build configuration

## 📋 Before Publishing

### 1. Create App Assets
- [ ] Create `assets/icon.png` (1024x1024px)
- [ ] Create `assets/splash.png` (1284x2778px recommended)
- [ ] Create `assets/adaptive-icon.png` (1024x1024px)
- [ ] Create `assets/favicon.png` (48x48px)

### 2. Update Version
- [ ] Update version in `app.json` (currently 1.0.0)
- [ ] Update Android versionCode if needed

### 3. Build App Bundle
```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build for production
eas build --platform android --profile production
```

### 4. Test Build
- [ ] Download and test the AAB file
- [ ] Test on real device
- [ ] Verify all screens work
- [ ] Check navigation

### 5. Upload to Play Console
- [ ] Go to Google Play Console
- [ ] Navigate to SplitEase app
- [ ] Upload new AAB to Internal/Closed testing first
- [ ] Test with testers
- [ ] Then promote to Production

## 🚀 Features to Add (Future)
- Expense creation/editing
- Group management
- Friend management
- Balance calculations
- Settlement tracking
- Receipt scanning
- Backend/database integration
- Authentication (Clerk - currently bypassed)

## 📝 Notes
- Authentication is currently disabled for testing
- All data is mock/placeholder
- App is ready for UI/UX testing
- Backend integration needed for full functionality
