#!/bin/sh
# Raise the site version so every visitor loads the newest files.
# Usage: ./bump.sh   (run before each commit)
set -e
cd "$(dirname "$0")"
old=$(sed -n 's/.*"v":"\([0-9]*\)".*/\1/p' version.json)
new=$((old + 1))
sed -i "s/?v=$old\"/?v=$new\"/g; s/SITE_VERSION = '$old'/SITE_VERSION = '$new'/" index.html
printf '{"v":"%s"}\n' "$new" > version.json
echo "version $old -> $new"
