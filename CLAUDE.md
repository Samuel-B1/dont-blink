# DON'T BLINK: project instructions for Claude

A 3D browser horror game controlled by webcam eye tracking. The whole game is `dont-blink.html`; `README.md` describes it for players.

GitHub repository: https://github.com/Samuel-B1/dont-blink (private, branch `main`, remote `origin`).

## Keep GitHub up to date: always

**Every time you change any file in this project, commit and push the change to GitHub before you end your turn.** This is a standing instruction from the owner: you do not need to ask before committing or pushing to `origin/main` here.

After each change:

1. Make sure the change works. At minimum, the page loads with no console errors.
2. Stage everything: `git add -A`
3. Commit with a short message that says what changed and why, in the imperative mood (for example: "Add head-pose calibration stage").
4. Push: `git push origin main`
5. Tell the user what was pushed, with the commit's short hash.

Rules:
- Never force-push, rewrite history, or delete branches.
- Never commit secrets: API keys, tokens, `.env` files or credentials.
- If the push fails (no network, rejected, conflict), say so plainly. Don't try to work around it with force or reset. Leave the commit local and tell the user what happened.
- If a change touches how the game is played or run, update `README.md` in the same commit.

## Running locally

Serve the folder, then open http://localhost:8777/dont-blink.html in Chrome (the webcam only works on localhost or HTTPS):

```
python -m http.server 8777
```
