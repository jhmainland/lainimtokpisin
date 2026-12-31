#!/bin/sh
# Sets up a workspace for the French build and the checks, which expect these paths:
#   /home/claude/tp  the site (this repository)
#   /home/claude/t   tools/checks
#   /home/claude/fr  tools/fr
# Run from anywhere: sh tools/setup.sh
R=$(cd "$(dirname "$0")/.." && pwd)
mkdir -p /home/claude
for p in tp t fr; do [ -e /home/claude/$p ] && [ ! -L /home/claude/$p ] && mv /home/claude/$p /home/claude/$p.old; done
ln -sfn "$R" /home/claude/tp
ln -sfn "$R/tools/checks" /home/claude/t
ln -sfn "$R/tools/fr" /home/claude/fr
echo "Linked /home/claude/tp, /home/claude/t and /home/claude/fr to this repository."
