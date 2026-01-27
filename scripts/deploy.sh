#!/bin/bash
# DEMO FILE - NOT FUNCTIONAL
# This is a demo deployment script for demonstration purposes only.

set -e

echo "🚀 Deploying Factorial Proxy Demo..."
echo ""
echo "⚠️  WARNING: This is a demo project and should NOT be deployed to production!"
echo ""

# Check if we're on the main branch
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "❌ Deployment should only be done from the main branch."
    echo "   Current branch: $CURRENT_BRANCH"
    exit 1
fi

# Run tests (if they existed)
echo "🧪 Running tests..."
echo "   (Skipped - demo mode)"

# Build the project
echo ""
echo "🔨 Building project..."
npm run build

# Deploy (demo - doesn't actually deploy)
echo ""
echo "📤 Deploying..."
echo "   (Deployment skipped - demo mode)"

echo ""
echo "✅ Deployment complete (demo mode)!"
echo ""
echo "NOTE: This script does not actually deploy anything."

