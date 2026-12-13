#!/usr/bin/env bash
# Used by .github/workflows/test.yml after the browser suite has run. It never commits to the branch under test.
# It collects the pictures a run made that the branch does not have yet:
#   - new screens: the browser suite saved a first picture in tests/baseline/pixels (no saved picture existed)
#   - changed screens: the browser suite wrote the picture it took to tests/results/pixels (it differs from the saved one)
# and pushes them, on top of the tested commit, to the side branch ci-pictures/<branch>. Nothing runs on that branch and
# no pull request uses it. Whoever works on <branch> fetches it, looks at the pictures and commits the ones they mean to
# keep to <branch> themselves (see CLAUDE.md, "Screen pictures"). A workflow commit on a pull request's branch makes
# GitHub hold the next run for the repository owner's approval, so this script never makes one.
# Usage: tools/ci-pictures.sh <branch> fail|keep-going
#   fail        exit 1 when there were new or changed pictures (pull request checks: a screen with no saved picture
#               is not checked at all, so it may not pass)
#   keep-going  exit 0 (the "pictures" run, whose only job is to make them)
set -euo pipefail
BRANCH=$1 MODE=${2:-fail}
SIDE="ci-pictures/$BRANCH"
NEW=$(git ls-files --others --exclude-standard tests/baseline/pixels)
CHANGED=""
if [ -d tests/results/pixels ]; then
  for f in tests/results/pixels/*.png; do
    [ -e "$f" ] || continue
    cp "$f" "tests/baseline/pixels/$(basename "$f")"
    CHANGED="$CHANGED tests/baseline/pixels/$(basename "$f")"
  done
fi
if [ -z "$NEW" ] && [ -z "$CHANGED" ]; then
  echo "Every screen matches its saved picture."
  exit 0
fi
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add tests/baseline/pixels
git commit -q -m "Pictures the Tests workflow took on $BRANCH (new or changed screens), for review; not part of $BRANCH" || true
git push -q -f origin "HEAD:refs/heads/$SIDE"
{
  echo "### Screen pictures saved to the branch \`$SIDE\`"
  echo
  echo "Nothing was committed to \`$BRANCH\`. To keep these pictures, look at them and commit them yourself:"
  echo
  echo '```'
  echo "git fetch origin $SIDE"
  echo "git diff --stat HEAD FETCH_HEAD -- tests/baseline/pixels"
  echo "git checkout FETCH_HEAD -- tests/baseline/pixels"
  echo '```'
  echo
  for f in $NEW; do echo "- new screen: \`$(basename "$f")\`"; done
  for f in $CHANGED; do echo "- changed screen: \`$(basename "$f")\`"; done
} >> "${GITHUB_STEP_SUMMARY:-/dev/null}"
N=$(echo $NEW | wc -w) C=$(echo $CHANGED | wc -w)
MSG="$N new and $C changed screen pictures are on the branch $SIDE: fetch it, check them, and commit the ones to keep (CLAUDE.md, Screen pictures)"
if [ "$MODE" = fail ]; then
  echo "::error title=Screen pictures::$MSG"
  exit 1
fi
echo "::notice title=Screen pictures::$MSG"
