#!/bin/bash
# scenes.js = land dots (dotted globe) + runtime head + beats + scene()
cd "$(dirname "$0")" && { printf 'const LAND = '; cat assets/land_dots.json; printf ';\n'; cat src/head.js src/beats_*.js src/main.js; } > scenes.js
