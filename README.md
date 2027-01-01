# Evidence Pass

A customer sent you a security questionnaire. Before you answer it, let your own coding agent read your repo and write down what the code actually shows.

Evidence Pass is a free skill for Claude Code, Cursor, Codex and other coding agents. It runs inside your repository, on your machine, and writes one file: `security-evidence.md`. For each topic a questionnaire asks about, the sheet says what the code shows, cites the exact `path:line`, says plainly what it could not find, and drafts an honest answer you can paste.

- **Read-only.** It edits nothing except the one sheet. No installs, no builds, no network calls.
- **Nobody asks for repo access.** The code stays where it is. (Your coding agent's model provider sees what the agent reads, the same as for any other task you give it.)
- **Never claims compliance.** It reports what the code does. It will not tell a buyer you are "SOC 2 compliant" or "secure".
- **Honest "not found".** When something is not in the code, the sheet says so and lists what was searched.

## What it checks

1. Authentication (method, provider, MFA, password hashing, sessions)
2. Authorization and access control (server-side role and owner checks, row level security)
3. Encryption in transit
4. Encryption at rest and key management
5. Hosting and where data lives
6. Personal data stored, and the third parties that receive it (a draft subprocessor list)
7. Backups and recovery
8. Logging and monitoring (app logs, error tracking, audit trail)
9. Dependency and vulnerability management
10. Secrets handling
11. Change management and secure development
12. Application security controls (headers, validation, rate limits, CSRF and CORS, webhook signatures)
13. Data retention and deletion
14. Incident response and security contact
15. AI and model use

Each item gets a status (FOUND, PARTLY, NOT FOUND, OUTSIDE THE CODE, NOT USED), a draft answer labelled **True today**, **True once you** do a named step, **Do not claim**, or **You answer this**, and the matching section names in SIG Lite, CAIQ v4 and HECVAT 4. The sheet ends with the questions no repo can answer (policies, MFA on company accounts, background checks, pen tests) and a short list of gaps worth closing.

See [a sample excerpt](examples/sample-excerpt.md) from a real run.

## Install

### Claude Code

As a plugin:

```
/plugin marketplace add turleydesigns/evidence-pass
/plugin install evidence-pass@evidence-pass
```

Or copy the skill into your project:

```bash
mkdir -p .claude/skills/evidence-pass
curl -fsSL https://raw.githubusercontent.com/turleydesigns/evidence-pass/main/skills/evidence-pass/SKILL.md \
  -o .claude/skills/evidence-pass/SKILL.md
```

Then ask: **"Run the evidence pass."**

### Cursor

```bash
mkdir -p .cursor/rules
curl -fsSL https://raw.githubusercontent.com/turleydesigns/evidence-pass/main/.cursor/rules/evidence-pass.mdc \
  -o .cursor/rules/evidence-pass.mdc
```

Then ask the agent: **"Run the evidence pass."**

### Codex, Gemini CLI, Aider, Copilot agent, anything else

```bash
mkdir -p .evidence-pass
curl -fsSL https://raw.githubusercontent.com/turleydesigns/evidence-pass/main/AGENTS.md \
  -o .evidence-pass/AGENTS.md
```

Then ask: **"Run the evidence pass in .evidence-pass/AGENTS.md."** For Codex: `codex exec "Run the evidence pass in .evidence-pass/AGENTS.md"`.

Gemini CLI can also install this repo as an extension (`gemini extensions install https://github.com/turleydesigns/evidence-pass`); the skill is in `skills/evidence-pass/`.

## Before you share the sheet

The sheet names internal files, services and gaps. Read it before you send it anywhere, and keep it out of public repositories (add `security-evidence.md` to `.gitignore`). It is evidence for your answers, not the answers to send as-is.

## Want the questionnaire filled in for you?

Answer from the sheet yourself, or paste it, with the questionnaire, into [Questionnaire Rescue](https://uxcontinuum.com/security-questionnaire). We fill the questionnaire from your evidence sheet plus an outside scan of your live app, and a named senior engineer reviews every answer. No repo access needed, because the sheet already holds the evidence.

## How the questionnaire mapping was made

Section names only. Evidence Pass never reproduces question text from these documents:

- **SIG and SIG Lite** are licensed by Shared Assessments. The domain names used here come from public SIG overviews (21 domains in recent editions). Check them against the edition your customer sent.
- **CAIQ** is published by the Cloud Security Alliance with the Cloud Controls Matrix; its terms bar redistribution. The codes used here are the CCM v4 domain codes (IAM, DSP, CEK and so on).
- **HECVAT 4** is copyright EDUCAUSE; vendors may use it in their college dealings at no cost. Section names here were read from the HECVAT 4.1.6 workbook on 2026-12-24 (Organization, Product, Infrastructure, IT Accessibility, Case-Specific, AI, Privacy and their sub-sections).

Evidence Pass is not affiliated with Shared Assessments, the Cloud Security Alliance or EDUCAUSE.

## Limits

- It reads code, not your running system. Dashboard settings (backups, regions, branch protection, MFA on the cloud console) show up as OUTSIDE THE CODE with a pointer to where to check.
- An agent can still misread code. Every claim carries a `path:line` so you can check it in seconds; check the ones you will rely on.
- It is not an audit, a penetration test or a certification.

## Contributing

The skill text lives in `skills/evidence-pass/SKILL.md`. `AGENTS.md` and `.cursor/rules/evidence-pass.mdc` are generated from it:

```bash
node scripts/build.mjs   # regenerate
node scripts/check.mjs   # verify sync, guard rails, no em dashes
```

Issues and pull requests welcome, especially false positives: paste the claim, the cited line and why it is wrong.

## License

MIT. Made by [UX Continuum](https://uxcontinuum.com).

## More from Turley Designs

- [Smoke Run](https://getsmokerun.com/?utm_source=evidence-pass&utm_medium=td-network&utm_campaign=more-from): tests your signup and checkout
- [RelayPlane](https://relayplane.com/): open source LLM gateway
- [Carrykeys](https://carrykeys.turleydesigns.com/): license keys after Lemon Squeezy
- [Token Cutoff](https://token-cutoff.turleydesigns.com/): Zendesk API token cutoff check

[All Turley Designs products](https://turleydesigns.com/products)
