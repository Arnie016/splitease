#!/usr/bin/env bash

set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
report_dir="$repo_root/reports/daily"
timestamp="$(TZ=Asia/Singapore date '+%Y-%m-%d %H:%M:%S %z')"
report_file="$report_dir/$(TZ=Asia/Singapore date '+%Y-%m-%d').md"

mkdir -p "$report_dir"

pass_count=0
warn_count=0

append() {
  printf '%s\n' "$1" >> "$report_file"
}

run_check() {
  local label="$1"
  shift

  if "$@" >/dev/null 2>&1; then
    append "### PASS: $label"
    append ""
    append "Check completed successfully."
    append ""
    pass_count=$((pass_count + 1))
  else
    append "### WARN: $label"
    append ""
    append "Check needs attention."
    append ""
    warn_count=$((warn_count + 1))
  fi
}

printf '# SplitEase Daily QA Report\n\n' > "$report_file"
append "- Run at: $timestamp"
append "- Repo: $repo_root"
append ""

run_check "Core app layout exists" test -f "$repo_root/app/_layout.tsx"
run_check "Tabs layout exists" test -f "$repo_root/app/(tabs)/_layout.tsx"
run_check "Docs consolidation exists" test -f "$repo_root/docs/SETUP.md"
run_check "Expo config exists" test -f "$repo_root/app.json"

if [ -d "$repo_root/node_modules/typescript" ]; then
  if (cd "$repo_root" && npm run typecheck >/dev/null 2>&1); then
    append "### PASS: TypeScript typecheck"
    append ""
    append "TypeScript completed without errors."
    append ""
    pass_count=$((pass_count + 1))
  else
    append "### WARN: TypeScript typecheck"
    append ""
    append "TypeScript reported errors."
    append ""
    warn_count=$((warn_count + 1))
  fi
else
  append "### WARN: TypeScript typecheck"
  append ""
  append "Skipped because dependencies are not installed."
  append ""
  warn_count=$((warn_count + 1))
fi

append "## Summary"
append ""
append "- Passed: $pass_count"
append "- Warnings: $warn_count"
