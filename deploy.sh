#!/bin/bash
# Deploys asmasaliba.com (Cloudflare Worker "asmasaliba", static assets only)
set -e
cd "$(dirname "$0")"
npx --yes wrangler@4 deploy
