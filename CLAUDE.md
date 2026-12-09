# DON'T BLINK: project instructions for Claude

A 3D browser horror game controlled by webcam eye tracking. The whole game is `index.html`, which is the homepage of the live site: https://samuel-b1.github.io/dont-blink/ (GitHub Pages, deployed automatically from `main`). `dont-blink.html` only redirects old links to it. `README.md` describes the game for players.

GitHub repository: https://github.com/Samuel-B1/dont-blink (public, branch `main`, remote `origin`).

## Before starting any change: pull first

Several people push to this repository. **Before you start work on any change or new feature, fetch and pull the latest `main` from GitHub**, so you build on everyone's current work and the push at the end is a simple fast-forward:

1. Check for uncommitted local changes with `git status`. If there are any, tell the user before pulling. Don't discard them.
2. Run `git fetch origin`, then `git pull --ff-only origin main`.
3. If new commits came in, tell the user in one or two lines who made them and what they changed.
4. If the pull can't fast-forward (local and remote have both moved on), run `git pull --rebase origin main`. If that hits a conflict, stop and show the user the conflicting files. Don't resolve a conflict in someone else's work by guessing, and never discard their commits.

Pull again right before pushing if the work took a long time. If a push is still rejected, pull with rebase and push again; never force-push.

## Keep GitHub up to date: always

**Every time you change any file in this project, commit and push the change to GitHub before you end your turn.** This is a standing instruction from the owner: you do not need to ask before committing or pushing to `origin/main` here.

After each change:

1. Make sure the change works. At minimum, the page loads with no console errors.
2. Stage everything: `git add -A`
3. Commit with a short message that says what changed and why, in the imperative mood (for example: "Add head-pose calibration stage").
4. Push: `git push origin main`
5. **Confirm it in the chat, every time.** After each successful push to `main`, tell the user plainly that it was committed and pushed. Include:
   - the commit's short hash and message,
   - a one-line summary of what changed,
   - a note that GitHub Pages will update within about a minute: https://samuel-b1.github.io/dont-blink/

   If the commit or push failed, say that instead, plainly. Never report a push that didn't happen.

Rules:
- Never force-push, rewrite history, or delete branches.
- Never commit secrets: API keys, tokens, `.env` files or credentials.
- If the push fails (no network, rejected, conflict), say so plainly. Don't try to work around it with force or reset. Leave the commit local and tell the user what happened.
- If a change touches how the game is played or run, update `README.md` in the same commit.

## Usage limit: stop at 75%

Never use more than 75% of the plan's session (5-hour) limit or weekly limit.

- Check usage before starting any task, and again between steps of a long task. Use `get_usage` in the desktop app, or `/usage` in the CLI.
- If either the session or the weekly limit is at 75% or higher, don't go on. Finish or safely stop the current step, commit and push what's done (see above), then tell the user the usage figures and wait for them to say whether to continue.
- If usage can't be read, say so and ask the user before starting a large task.

## Running locally

For development, serve the folder, then open http://localhost:8777/ in Chrome (the webcam only works on localhost or HTTPS):

```
python -m http.server 8777
```
