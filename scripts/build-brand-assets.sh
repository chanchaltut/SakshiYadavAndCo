#!/usr/bin/env bash
# Regenerates every brand image in public/ from the official CA India logo (public/ca-india-logo.svg):
#   favicons, apple-touch / maskable icons, the lock-up PNG (scripts/brand-assets/lockup.html)
#   and the Open Graph / Twitter share image (scripts/brand-assets/og.html).
# Requires Google Chrome (headless) and Python 3 with Pillow. Run from the project root.
set -euo pipefail
cd "$(dirname "$0")/.."
TMP="$(mktemp -d)"
CHROME="${CHROME:-google-chrome}"

shot() { # shot <html> <width> <height> <scale> <out.png>
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor="$4" \
    --allow-file-access-from-files --virtual-time-budget=8000 \
    --window-size="$2,$3" --screenshot="$5" "file://$PWD/scripts/brand-assets/$1" >/dev/null 2>&1
}

shot mark.html   1204 896 2 "$TMP/mark.png"
shot lockup.html 1200 300 1 "$TMP/lockup.png"
shot og.html     1200 630 1 "$TMP/og.png"

python3 scripts/brand-assets/make_icons.py "$TMP/mark.png"

python3 - "$TMP" <<'PY'
import sys
from PIL import Image
tmp = sys.argv[1]
Image.open(f"{tmp}/lockup.png").convert("RGB").save("public/logo-full.png", optimize=True)
og = Image.open(f"{tmp}/og.png").convert("RGB")
for name in ("og-image.jpg", "twitter-card.jpg"):
    og.save(f"public/{name}", quality=88, optimize=True, progressive=True)
print("lock-up + share images written to public/")
PY
rm -rf "$TMP"
