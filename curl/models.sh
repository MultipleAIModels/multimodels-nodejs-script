#!/usr/bin/env bash
# List every available model.
# Usage:  ABLITMODELS_API_KEY=sk-... ./curl/models.sh
set -euo pipefail

curl https://ablitmodels.com/v1/models \
  -H "Authorization: Bearer ${ABLITMODELS_API_KEY:?set ABLITMODELS_API_KEY}"
