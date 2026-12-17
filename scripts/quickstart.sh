#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-gift-finder"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Find personalized gift ideas for a partner, parent, friend, colleague, boss, or corporate client"
  printf '%s\n' "2. Match gifts to a specific occasion (birthday, anniversary, Tet, Christmas, housewarming, wedding, graduation, client appreciation)"
  printf '%s\n' "3. Stay within a specific budget in VND or USD while balancing practicality and emotional value"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
