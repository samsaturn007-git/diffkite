#!/bin/sh
set -eu
PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
export PATH
cd "$(dirname "$0")"
if ! command -v node >/dev/null || ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 24 ? 0 : 1)'; then
  echo 'Install Node.js 24 or newer, then open this installer again.'
  exit 1
fi
if ! command -v git >/dev/null; then
  echo 'Install Git, then open this installer again.'
  exit 1
fi
exec node dist/cli.mjs setup "$@"
