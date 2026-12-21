#!/bin/sh
# Downloads Dystil and adds the skill to it. Usage: sh setup.sh [folder]
set -e
here=$(cd "$(dirname "$0")" && pwd)
dir=${1:-Dystil}

if [ -d "$dir/crates/dystil-redact" ]; then
  echo "Using the Dystil copy in $dir"
else
  git clone https://github.com/Second-Order-Systems/Dystil.git "$dir"
fi

mkdir -p "$dir/.claude/skills"
if [ -e "$dir/.claude/skills/add-redaction-rule" ]; then
  echo "Skill already there, left as it is."
else
  cp -R "$here/.claude/skills/add-redaction-rule" "$dir/.claude/skills/"
  echo "Skill added."
fi

sh "$here/check.sh" || echo "Install the missing tools before you build."
echo "Next: cd $dir && claude, then type /add-redaction-rule"
