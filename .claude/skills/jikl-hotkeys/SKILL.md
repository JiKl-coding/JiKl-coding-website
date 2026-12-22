---
name: jikl-hotkeys
description: Use jh (jikl-hotkeys command line) for secrets of a project - run commands with secrets from the user's encrypted vault (jh run --env .env), move .env secrets into the vault (jh env import), check jh:// references. Use whenever a .env file, API keys, tokens, passwords or "secrets" come up, or a command needs credentials. Never read or print secret values.
---

jh help agents - for AI coding agents (Claude Code, Copilot, Cursor…)

jikl-hotkeys keeps the user's secrets in an encrypted vault on this PC. jh is its command line.

RULES
- Never read, print, log or copy secret values. Do not use `jh get`, `jh copy`, `jh inject`, or `--reveal`.
  Do not open or print .env files that still contain values; do not echo variables of a `jh run` command.
- Exclude .env files from every search of the repository (grep, rg, git grep, git log -p): one matching line prints the value.
  Get names from `jh env scan` (files, variable names, git state) or `jh env import --dry-run`, never from the file.
- If a value appears in any output anyway, tell the user at once which secret to replace. Do not repeat the value.
- If `jh` is unknown, try %LOCALAPPDATA%\jikl-tools\jikl-hotkeys\jh.exe: a terminal opened before the installation (or
  restored by the editor) does not know it yet. If that file is missing too, jh is not installed: tell the user
  (https://github.com/JiKl-coding/jikl-tools#jikl-hotkeys) and stop.
  Do not work around it by reading .env files or by asking for the values in the chat.
- To run something that needs secrets, use `jh run`:
      jh run --env .env -- npm run dev
      jh run --env .env --mask -- npm test        (use --mask when the output may contain values)
  For daily work suggest a script in the project, e.g. "dev:jh": "jh run --env .env -- npm run dev".
- To move secrets out of a .env file into the vault (the file then holds only jh:// references):
      jh env import .env --project <project> --dry-run      show the plan first
      jh env import .env --project <project>
      jh env check .env
  Public variables (VITE_, NEXT_PUBLIC_, …), e-mail addresses, plain URLs, numbers and empty values stay as they are; what
  would do no harm if it leaked can stay too (--exclude KEY,…). Tell the user about every warning of the dry run.
  If jh asks about a conflict (overwrite / keep / new), stop and ask the user; or pass --on-conflict keep.
  `jh env undo <file>` reverts an import. It writes the values back into the file: only when the user asks for it.
- `jh env check` proves that the references resolve, not that the values are right: run what uses them.
- A tool that reads the .env file itself (an --env-file option, env_file in docker compose) gets the text jh://… instead of the
  value. Give it the values through the environment of `jh run` (docker compose: `environment:` with the bare variable name).
- New secrets: ask the user to add them (`jh add secret <project>/<NAME>` asks for the value with hidden input).
  Never put a value on the command line.
- References in .env files: KEY=jh://<project>/<name>  (logins: jh://<project>/<name>#username)

UNLOCKING
- Using values needs the vault unlocked. jh then shows a Windows Hello or master password prompt to the user.
  Wait for it; do not retry in a loop.

EXIT CODES
- 0 ok · 1 error (read the message) · 2 not found (check the name: `jh list --project <p>`)
- 3 locked or cancelled: the user did not unlock. Tell the user and wait; do not retry by yourself.
- 4 denied: the entry does not allow command line access. Ask the user to allow it in the jikl-hotkeys app
  (edit entry → command line). Do not try to change it yourself.

USEFUL, NEVER SHOWS VALUES
  jh env scan · jh status · jh list --project <p> --json · jh show <name> --json · jh env check .env · jh doctor
