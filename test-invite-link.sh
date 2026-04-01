#!/bin/bash
# Quick script to test invite links

echo "🔗 SplitEase Invite Link Tester"
echo "================================"
echo ""

# Get token from user
read -p "Enter invite token (from app): " TOKEN

if [ -z "$TOKEN" ]; then
  echo "❌ Error: Token required"
  exit 1
fi

LINK="splitease://group/invite/$TOKEN"
echo ""
echo "📱 Testing deep link: $LINK"
echo ""

# Detect platform
if [[ "$OSTYPE" == "darwin"* ]]; then
  echo "🍎 iOS Simulator detected"
  echo "Running: xcrun simctl openurl booted \"$LINK\""
  xcrun simctl openurl booted "$LINK"
elif command -v adb &> /dev/null; then
  echo "🤖 Android detected"
  echo "Running: adb shell am start -a android.intent.action.VIEW -d \"$LINK\""
  adb shell am start -a android.intent.action.VIEW -d "$LINK"
else
  echo "⚠️  Platform not detected. Manual test required:"
  echo ""
  echo "iOS Simulator:"
  echo "  xcrun simctl openurl booted \"$LINK\""
  echo ""
  echo "Android:"
  echo "  adb shell am start -a android.intent.action.VIEW -d \"$LINK\""
  echo ""
  echo "Or paste in browser: $LINK"
fi

echo ""
echo "✅ Test command executed!"
