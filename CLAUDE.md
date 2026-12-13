# Working on Gridiron

Notes for anyone (people or Claude sessions) who changes this repository. How to build and test is in `README.md`.

## Pull requests

- `main` is protected: a pull request merges only when both required checks, "quick tests (group 1 of 2)" and
  "quick tests (group 2 of 2)", pass on its latest commit. They run on every push to the pull request's branch.
- Push every commit yourself. Never let a workflow or bot commit to a pull request's branch: GitHub then holds the next
  test run until the repository owner presses "Approve and run", and the merge waits on them. The Tests workflow is set
  up so it never does this; keep it that way.

## Screen pictures

The browser suite compares every screen with a saved picture in `tests/baseline/pixels` (three iPhone sizes each).
Pictures must come from GitHub's Chromium on Ubuntu, because another machine draws text a little differently, and
Claude sessions have no browser for the suite (it is reported as SKIP there). So when a change adds a screen
or changes how one looks, get the new pictures from a workflow run and commit them yourself:

1. Push your branch (a pull request is not needed yet).
2. Run the Tests workflow by hand on it with tier `pictures`, which takes every screen at every size:

   ```
   gh api -X POST repos/ncg0908/gridiron/actions/workflows/test.yml/dispatches -f ref=<branch> -f 'inputs[tier]=pictures'
   ```

   or on GitHub: Actions > Tests > Run workflow, pick the branch and tier "pictures".
3. Wait for that run to finish (job "screen pictures", about 10 minutes):

   ```
   gh api "repos/ncg0908/gridiron/actions/runs?branch=<branch>&event=workflow_dispatch&per_page=1" --jq '.workflow_runs[0] | [.id,.status,.conclusion]'
   ```

4. If any picture is new or differs from the saved one, the run pushed them, on top of your commit, to the side branch
   `ci-pictures/<branch>` (the run's summary lists them). Nothing was committed to your branch. Fetch them and look:

   ```
   git fetch origin ci-pictures/<branch>
   git diff --stat HEAD FETCH_HEAD -- tests/baseline/pixels
   git show FETCH_HEAD:tests/baseline/pixels/<screen>@390x844.png > /tmp/new.png   # open it and check it
   ```

   A picture that changed when your change should not have touched that screen is a bug to fix, not a picture to keep.
5. Commit the pictures you mean to keep to your branch and push:

   ```
   git checkout FETCH_HEAD -- tests/baseline/pixels/<files>      # or the whole folder once all are checked
   git commit -m "Save screen pictures for <change>"
   git push
   ```

6. Open the pull request (or, if it is open, this push starts its checks). The quick checks compare against the
   pictures you committed and pass with no run held.

If a pull request's quick check fails with "new and changed screen pictures are on the branch ci-pictures/<branch>",
the same run already pushed them: do steps 4 and 5. A screen with no saved picture fails the check, because otherwise
that screen would never be compared.

The side branches `ci-pictures/*` are only a way to hand pictures over. Nothing runs on them; after a merge to `main`,
the workflow removes those over a day old whose branch has no open pull request. Never open a pull request from one.
