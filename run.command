#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null; then echo 'Install Node.js 20+ from https://nodejs.org/'; read -r; exit 1; fi
if [ ! -f .env ] && [ -z "$GEMINI_API_KEY" ]; then read -rsp 'Gemini API key (hidden): ' GEMINI_API_KEY; echo; export GEMINI_API_KEY; fi
(sleep 1; open http://localhost:8080) &
node server.mjs
