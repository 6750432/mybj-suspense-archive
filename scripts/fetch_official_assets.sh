#!/usr/bin/env bash
# Fetch public official assets for local inspection only.
# Files are written to local_assets/ (git-ignored) by default.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${1:-$ROOT/local_assets}"
INDEX="$ROOT/archive/02_assets/asset_index.tsv"
mkdir -p "$OUT"
[ -f "$INDEX" ] || { echo "missing $INDEX"; exit 1; }
echo "Output: $OUT"
echo "Only public URLs are fetched. Respect the rights holder's terms."
echo
# Skip header, read selected columns
while IFS=$'\t' read -r file type lm bj bytes url status; do
  [ "$file" = "file" ] && continue
  [ -z "${url:-}" ] && continue
  case "$url" in
    http*) ;;
    *) continue ;;
  esac
  dest="$OUT/$file"
  mkdir -p "$(dirname "$dest")"
  printf '%-32s ' "$file"
  code=$(curl -L --max-time 25 --silent --show-error -o "$dest" -w '%{http_code}' "$url" 2>/dev/null || echo "000")
  size=$(wc -c < "$dest" 2>/dev/null || echo 0)
  mime=$(file -b --mime-type "$dest" 2>/dev/null || echo unknown)
  if [ "$code" = "200" ] && [ "$size" -gt 2000 ]; then
    echo "OK  $code  ${size}B  $mime"
  else
    echo "WARN $code  ${size}B  $mime  ($status)"
  fi
done < "$INDEX"
echo
echo "Done. These files are for local inspection only; do not commit them."
