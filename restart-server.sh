#!/bin/bash
# Stop any Node server using port 5000, then start app.js
echo "Stopping any process on port 5000..."
lsof -ti :5000 | xargs kill -9 2>/dev/null || true
sleep 1
echo "Starting server..."
cd "$(dirname "$0")"
node app.js
