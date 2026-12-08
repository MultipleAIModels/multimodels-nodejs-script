#!/usr/bin/env bash
# Basic chat completion with raw HTTP (no SDK).
# Usage:  ABLITMODELS_API_KEY=sk-... ./curl/chat.sh
set -euo pipefail

curl https://ablitmodels.com/v1/chat/completions \
  -H "Authorization: Bearer ${ABLITMODELS_API_KEY:?set ABLITMODELS_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-6-astra",
    "messages": [
      { "role": "user", "content": "Say hello in five languages." }
    ]
  }'
