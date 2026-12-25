# Listing drafts

Ready-to-paste text for the places Evidence Pass can be listed. Nothing here has been submitted. Each one needs a person with the right login to press submit. Checked 2026-12-25.

## Where it stands

| Place | Status | What it needs |
|---|---|---|
| Claude Code plugin marketplace (this repo) | Live | Nothing. `/plugin marketplace add turleydesigns/evidence-pass` works today. |
| BehiSecc/awesome-claude-skills | PR open (#2414, 2026-12-24) | Wait for the maintainer. |
| Anthropic plugin directory | Not submitted | Matt's claude.ai login at https://claude.ai/directory/manage. Draft 1 below. |
| Cursor Marketplace | Not submitted | Matt's Cursor login and a Cursor plugin manifest. Draft 2 below. |
| skills.sh, Gemini CLI extension gallery | Auto-indexed from installs and GitHub topics | Nothing to submit. Check later that it shows up. |
| hesreallyhim/awesome-claude-code | Not yet eligible | The list closes entries under 100 stars and takes the web issue form only. Draft 3 below, for later. |
| VoltAgent/claude-code-skills | Not yet eligible | It asks for real community use first. Same draft 3. |
| travisvn and ComposioHQ awesome lists | Skipped | Social proof required, or no merges since May. |

## Draft 1. Anthropic plugin directory

- **Name:** Evidence Pass
- **One line (under 80 characters):** Security questionnaire evidence from your own repo, written by your own agent
- **Category:** Security
- **Repository:** https://github.com/turleydesigns/evidence-pass
- **Homepage:** https://github.com/turleydesigns/evidence-pass
- **License:** MIT
- **Publisher:** UX Continuum (Turley Designs LLC)

**Description:**

A customer sent you a security questionnaire and you don't have SOC 2. You do have code. Evidence Pass is a skill your coding agent runs inside your repository. It reads the code and writes one file, `security-evidence.md`, covering 15 topics questionnaires ask about: sign-in and MFA, access control, encryption, where data lives, backups, logging, dependencies, secrets, retention, incident contact and AI use.

Every finding cites the exact `path:line`. When something isn't in the code, the sheet says "not found" and lists what was searched. Each item gets a draft answer marked True today, True once you do a named step, Do not claim, or You answer this, and is mapped to SIG Lite, CAIQ v4 and HECVAT 4 section names.

It is read-only. It edits nothing except the one sheet, installs nothing and makes no network calls. Nobody asks for access to your repo, and the code stays where it is (your agent's model provider sees what the agent reads, as with any task). It never claims you are compliant or secure.

**Try it:** "Run the evidence pass."

## Draft 2. Cursor Marketplace

- **Name:** Evidence Pass
- **Short description:** Your agent reads your repo and writes security questionnaire evidence with file:line citations. Read-only.
- **Install path today:** `.cursor/rules/evidence-pass.mdc` from this repo (see README).

**Description:**

Answer a SIG Lite, CAIQ or HECVAT questionnaire from what your code actually does. Ask Cursor to "run the evidence pass" and it writes `security-evidence.md`: 15 topics, each with what the code shows, the `path:line` it rests on, an honest "not found" where the code is silent, and a draft answer you can check. Read-only. It never claims compliance.

Before submitting: Cursor's marketplace wants its own plugin manifest. Add it in a separate change and run `node scripts/check.mjs`.

## Draft 3. Awesome lists (once eligible)

One line, in the format most lists use:

```
- [Evidence Pass](https://github.com/turleydesigns/evidence-pass) - Your coding agent reads your repo and writes security questionnaire evidence (SIG Lite, CAIQ, HECVAT) with file:line citations and honest not-found answers. Read-only, never claims compliance.
```

Why it belongs (for issue forms that ask): it uses Claude Code skills and the plugin marketplace as intended, runs entirely inside the user's own agent session, and fills a gap the existing questionnaire tools leave. They answer from documents a founder uploads, and a founder with no SOC 2 often has only code.

## Draft 4. Show HN (only if Matt wants to post it himself)

**Title:** Show HN: Evidence Pass, security questionnaire evidence from your repo via your coding agent

**Text:**

Small B2B teams keep getting security questionnaires (SIG Lite, CAIQ, HECVAT) before they have SOC 2. The tools I found answer from policy documents you upload. Early teams often have no documents, only code.

Evidence Pass is a skill file for Claude Code, Cursor, Codex and similar agents. You ask your agent to run it in your repo. It writes one markdown sheet with 15 topics, and every claim cites a file and line. Where the code shows nothing it says "not found" and what it searched for, so it doesn't make up answers. It's read-only and never says "compliant".

It's MIT and free. I'd like to hear about false positives. Paste the claim, the cited line and why it's wrong.

## Rules for whoever submits

- Submit under the product (Evidence Pass, UX Continuum), not a personal name.
- No prices in directory text. The paid questionnaire help lives on https://uxcontinuum.com/security-questionnaire and the README links it once.
- Don't say the code "never leaves your machine". The repo stays put and nobody asks for access, but the agent's model provider sees what the agent reads. Draft 1 says it that way.
- Record each submission (date, URL, status) in the table above.
