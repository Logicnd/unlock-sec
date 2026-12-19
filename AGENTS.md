# AGENTS.md

Rules for anyone, human or AI, writing or reviewing content for unlock-sec.

## Scope

- Only create and populate content for Tier 0 (`tiers/00-beginner/`) until the repo owner explicitly says otherwise.
- Do not generate files or content for Tier 1 (Amateur) or any higher tier yet.
- The full rank ladder, Tier 0 Beginner through Tier 24 Master, may only be listed as a roadmap table in the root `README.md`. Tier 0 is In Progress. Tiers 1 to 24 are Planned.

## Windows-first

- Assume the reader has only ever used Windows.
- Every command, shortcut, and file path must be for Windows and PowerShell.
- Do not use macOS or Linux commands, paths, or shortcuts as the main example. If a comparison is genuinely helpful, label it clearly and keep the Windows version first.

## Beginner tone

- Plain, clear English. Zero unnecessary jargon.
- Explain every command, flag (an option you add to a command, such as `-Name`), and concept the first time it appears.
- Short sentences. One idea at a time.
- No assumed knowledge. If a step needs a menu, name the menu and where to click.

## Formatting

- Clean Markdown.
- Scannable tables and lists.
- No emojis.
- No fluff, filler, hype, or marketing language.
- Code and commands in fenced code blocks with the language named, for example `powershell`.
- Links between files must be relative paths that work on GitHub.

## Safety and legality

- Only teach actions on computers, accounts, and networks the reader owns or has clear permission to use.
- Defensive and educational framing. Explain how to check and protect your own setup.
- Never include real passwords, tokens, personal data, or private addresses in examples. Use clearly fake examples.

## Gamified site

- The site is static only: `index.html` plus `assets/style.css` and `assets/app.js`. No build step, no frameworks, no tracking, no accounts.
- Progress lives in localStorage on the reader's device. Never send it anywhere.
- Scoring: lessons 20%, quizzes 50%, mini-games 30%. The progress gate is **100%**, not 90%. Do not lower it.
- Retakes are free and only the best score counts.
- Keep links relative so GitHub Pages works under a project subpath. Keep `.nojekyll`.
- No emojis in the site either. Use inline SVG icons. Flat colours, no gradients, no glass effects, no pill badges.
- Quiz and game answers must match the Tier 0 guides. If a guide changes, update the questions in the same change.

## Review checklist

Before merging a change, check:

1. Is it inside Tier 0 scope?
2. Is every example Windows and PowerShell?
3. Is every new term, command, and flag explained on first use?
4. Is the Markdown clean, with no emojis and no fluff?
5. Do all relative links resolve to real files?
6. If the site changed, is the gate still 100% and do quiz answers still match the guides?
