#!/usr/bin/env bash
# Pre-optimize images for Vercel static hosting.
# Build-time WebP avoids runtime Image Optimization quota (transformations, cache reads/writes).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ASSETS="$ROOT/assets"
QUALITY=82

if ! command -v cwebp >/dev/null 2>&1; then
  echo "cwebp is required. Install with: brew install webp"
  exit 1
fi

echo "Optimizing images in $ASSETS (quality=$QUALITY)..."

cwebp -q "$QUALITY" -resize 420 0 "$ASSETS/pizza-top.png" -o "$ASSETS/pizza-top-420.webp"
cwebp -q "$QUALITY" -resize 760 0 "$ASSETS/pizza-top.png" -o "$ASSETS/pizza-top-760.webp"
cwebp -q "$QUALITY" "$ASSETS/pizza-top.png" -o "$ASSETS/pizza-top.webp"

for name in person-slice person-reach friends-group; do
  cwebp -q "$QUALITY" -resize 768 0 "$ASSETS/$name.png" -o "$ASSETS/$name-768.webp"
  cwebp -q "$QUALITY" -resize 1080 0 "$ASSETS/$name.png" -o "$ASSETS/$name-1080.webp"
  cwebp -q "$QUALITY" "$ASSETS/$name.png" -o "$ASSETS/$name.webp"
done

echo "Done. WebP variants:"
ls -lh "$ASSETS"/*.webp
