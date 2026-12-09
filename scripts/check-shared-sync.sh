#!/usr/bin/env bash
# check-shared-sync.sh — LOCAL-ONLY drift check for the synced shared packages.
#
# Compares the copies of @kyro/types, @kyro/validation and @kyro/contracts in
# this repository against the source of truth in the sibling kryo-server
# checkout (../kyro), and FAILS LOUDLY (non-zero exit) on any difference.
# The backend owns the API contracts; the mobile copies must never drift
# from it silently. See ADR-008 and the "Keeping the shared packages in
# sync" section of the README.
#
# LOCAL-ONLY: this script relies on a sibling ../kyro checkout, which
# exists on a developer machine that has cloned both repositories side by
# side. It will NOT exist on GitHub, so this check must never be a required
# step in CI there: .github/workflows/ci.yml runs it only when the sibling
# checkout is present, and the script itself exits 0 (skipped) when the
# sibling is absent rather than failing the build for a missing local path.
#
# What is compared: each package's package.json and src/ directory. The
# per-package README.md is intentionally NOT compared — it carries the
# "synced copy, do not edit" warning, which exists only in this repository.
#
# Usage:
#   bash scripts/check-shared-sync.sh [path-to-kryo-server-checkout]
#   # defaults to ../kyro relative to this repository root
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
BACKEND_ROOT="${1:-$REPO_ROOT/../kyro}"
PACKAGES=(types validation contracts)

if [ ! -d "$BACKEND_ROOT/packages" ]; then
  echo "check-shared-sync: SKIP — backend checkout not found at $BACKEND_ROOT"
  echo "check-shared-sync: This is a local-only check; it runs only when a"
  echo "check-shared-sync: sibling kryo-server checkout is present."
  exit 0
fi

failures=0
for pkg in "${PACKAGES[@]}"; do
  local_dir="$REPO_ROOT/packages/$pkg"
  backend_dir="$BACKEND_ROOT/packages/$pkg"

  if [ ! -d "$backend_dir" ]; then
    echo "check-shared-sync: FAIL — $pkg: backend package missing at $backend_dir"
    failures=$((failures + 1))
    continue
  fi

  if ! diff -u "$local_dir/package.json" "$backend_dir/package.json" > /dev/null; then
    echo "check-shared-sync: FAIL — $pkg/package.json differs from $backend_dir/package.json"
    diff -u "$local_dir/package.json" "$backend_dir/package.json" || true
    failures=$((failures + 1))
  fi

  if ! diff -r --exclude=node_modules "$local_dir/src" "$backend_dir/src" > /dev/null; then
    echo "check-shared-sync: FAIL — $pkg/src differs from $backend_dir/src"
    diff -r --exclude=node_modules "$local_dir/src" "$backend_dir/src" || true
    failures=$((failures + 1))
  fi
done

if [ "$failures" -gt 0 ]; then
  echo "check-shared-sync: FAIL — $failures package(s) out of sync with kryo-server."
  echo "check-shared-sync: Edit the backend source of truth, then re-sync with:"
  echo "check-shared-sync:   cp -a ../kyro/packages/<name>/package.json packages/<name>/package.json"
  echo "check-shared-sync:   cp -a ../kyro/packages/<name>/src/. packages/<name>/src/"
  echo "check-shared-sync: (note the trailing /. — without it cp nests a copy inside the destination)"
  echo "check-shared-sync: (or rsync the two paths) and re-run this script."
  exit 1
fi

echo "check-shared-sync: OK — packages/types, packages/validation and packages/contracts match kryo-server."
