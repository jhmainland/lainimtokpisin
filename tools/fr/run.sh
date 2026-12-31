#!/bin/sh
# Builds the French site (fr/site.js and its pictures) from the English files and the French texts in this folder. Run after every change to the English site: sh tools/fr/run.sh
set -e
cd "$(dirname "$0")"
python3 build.py
python3 freeze.py
node --check ../../fr/site.js
rm -rf fr.js __pycache__
