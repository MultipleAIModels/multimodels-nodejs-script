#!/usr/bin/env bash
# Streaming chat completion (server-sent events).
# Usage:  ABLITMODELS_API_KEY=sk-... ./curl/streaming.sh
set -euo pipefail

curl -N https://ablitmodels.com/v1/chat/completions \
  -H "Authorization: Bearer ${ABLITMODELS_API_KEY:?set ABLITMODELS_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-6-astra",
    "stream": true,
    "messages": [
      { "role": "user", "content": "Count from 1 to 10 slowly." }
    ]
  }'
