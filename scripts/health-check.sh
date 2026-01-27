#!/bin/bash
# DEMO FILE - NOT FUNCTIONAL
# This is a demo health check script for demonstration purposes only.

set -e

HEALTH_URL="${1:-http://localhost:3000}"
TIMEOUT=5

echo "🏥 Health check for: $HEALTH_URL"
echo ""

# Check if server is responding
if curl -f -s -m $TIMEOUT "$HEALTH_URL" > /dev/null 2>&1; then
    echo "✅ Server is healthy"
    exit 0
else
    echo "❌ Server is not responding"
    exit 1
fi

