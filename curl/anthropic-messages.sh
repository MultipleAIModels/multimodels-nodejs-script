#!/usr/bin/env bash
# Anthropic-compatible Messages API with raw HTTP.
# Note the x-api-key header and the anthropic-version header.
# Usage:  ABLITMODELS_API_KEY=sk-... ./curl/anthropic-messages.sh
set -euo pipefail

curl https://ablitmodels.com/v1/messages \
  -H "x-api-key: ${ABLITMODELS_API_KEY:?set ABLITMODELS_API_KEY}" \
  -H "anthropic-version: 2023-06-01" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-opus-5-5",
    "max_tokens": 256,
    "messages": [
      { "role": "user", "content": "Give me a one-line productivity tip." }
    ]
  }'
