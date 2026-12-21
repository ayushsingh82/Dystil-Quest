#!/bin/sh
# Lists the tools needed to work on Dystil. It installs nothing.
missing=0
for tool in git bun cargo rustup; do
  if command -v "$tool" >/dev/null 2>&1; then
    echo "ok       $tool"
  else
    echo "MISSING  $tool"
    missing=1
  fi
done
command -v cmake >/dev/null 2>&1 && echo "ok       cmake" || echo "note     cmake not found (the build may need it)"
command -v ollama >/dev/null 2>&1 && echo "ok       ollama (optional)" || echo "note     ollama not found (optional)"
exit $missing
