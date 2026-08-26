#!/usr/bin/env bash
set -euo pipefail

echo "Installing project dependencies..."
npm install --no-audit --no-fund --prefer-offline

echo "Building the application..."
npm run build

echo "Post-merge setup completed successfully."