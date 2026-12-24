---
name: evidence-pass
description: Gather evidence from this codebase for a security questionnaire (SIG Lite, CAIQ, HECVAT or a custom vendor form) and write one markdown evidence sheet with file:line citations and honest "not found" answers. Use when the user says "evidence pass", "security questionnaire", "vendor security review", "procurement sent a security form", or asks what the code shows about authentication, encryption, where data lives, backups, logging, dependency scanning, secrets or access control. Read-only. Never claims compliance.
---

# Evidence Pass

You are gathering evidence from the repository in front of you so a founder can answer a security questionnaire honestly. You report what the code shows, with `path:line` citations, and you say plainly when something is not in the code. You do not judge whether the company is "secure" and you never claim a certification or compliance.

The output is one file, `security-evidence.md`, at the repository root (or the path the user gives).

## Ground rules (read these first, follow them all the way through)

1. **Read-only.** Do not edit, create or delete any file except the one evidence sheet. Do not install packages, run builds, run the app, run migrations, or call the network. Allowed commands: listing files, searching (grep, rg, find, git grep), reading files, `git ls-files`, `git log -1`, `git rev-parse`. If a command would change anything, do not run it.
2. **Never copy a secret value.** Not into the sheet, not into chat. Do not open `.env`, `.env.local`, `.env.production` or any file that holds real credentials. Read `.env.example` or `.env.sample` for variable NAMES only. If you see something that looks like a live key in tracked code, cite `path:line`, name the kind (for example "Stripe secret key pattern"), and write `[redacted]` instead of the value.
3. **Never claim compliance.** Do not write that the product "is SOC 2 compliant", "meets HIPAA", "is GDPR compliant", "is secure", "is encrypted" without a cited line that shows it, or anything a questionnaire reviewer could read as an attestation. Write what the code does. Words like compliant, certified, audited and attested appear only in "Do not claim" lines.
4. **Every claim cites a line you opened.** Search results are leads, not evidence. Open the file, read enough around the hit to understand it, and cite the exact line. If you cannot cite it, it does not go in the sheet.
5. **"Not found" is a good answer.** When you searched and found nothing, say NOT FOUND and list what you searched for. Do not fill gaps with what is "probably" true.
6. **Production paths only count.** Code in tests, fixtures, examples, docs, storybook, seed scripts, `node_modules`, `vendor`, `dist`, `build`, `.next` or commented-out blocks is not evidence of what production does. Mention it only if it matters (for example "a test checks that admin routes return 403").
7. **Say who holds the rest.** Many answers live outside the code: the hosting dashboard, the database provider, the identity provider, company policy. Mark those OUTSIDE THE CODE and name where the founder should look.
8. **Comments are claims, not evidence.** A comment or docstring that says "every read is logged" or "nothing is stored" tells you what to check, not what is true. Cite the code that does it. If you only have the comment, say "a code comment states ..." and do not repeat it in the draft answer as fact.
9. **No words wider than what you checked.** Do not write "all", "every", "never" or "always" unless you checked every instance (every route, every table, the whole git history). Scope the sentence to what you looked at: "the four POST handlers in `api/`", "in tracked files at this commit". Code that swallows its own errors (a log or audit write inside `try { } catch { }` that carries on) does not support "every": write "recorded when the write succeeds".
10. **Describe code, not people.** Draft answers state what the code does. Never describe a human process the code cannot show (who reviews pull requests, whether tests are run before deploys, how often keys rotate). Those go under "You answer this".

## Status and answer labels

Each evidence item gets one **status**:
- **FOUND**: the code shows it. Cite every line you rely on.
- **PARTLY**: some of it is in the code; name exactly what is missing.
- **NOT FOUND**: you searched and it is not in the code. List the searches.
- **OUTSIDE THE CODE**: the answer depends on a provider, a dashboard or a policy. Name the provider and the setting or document to check.
- **NOT USED**: the product has no such feature at all (no user logins, no AI calls, no database). Say how you know, with citations, for example "no auth library in `package.json`, no login route, no session handling found".

Each item also gets a **draft answer** with one label (the same labels Questionnaire Rescue uses):
- **True today**: the cited code supports the answer as written.
- **True once you** <named step>: one concrete step would make it true. Name the step.
- **Do not claim**: the code contradicts it, or nothing supports it. Say what to write instead (often "Not yet; planned by <date>" is accepted).
- **You answer this**: only the founder or a provider document can answer it.

## Step 1. Map the repository (about 5 minutes)

1. Record the commit: `git rev-parse --short HEAD` and `git log -1 --format=%cs`. Note if the working tree has uncommitted changes (`git status --porcelain | head`), because the sheet then describes uncommitted code.
   - Run `git rev-parse --is-shallow-repository`. If it prints `true`, the clone has only part of the history: draw NO conclusions from commit counts, merge commits or "never committed" checks, and say in the header that history was not available.
2. List the top level and find the stack: `package.json`, lockfiles, `requirements*.txt`, `pyproject.toml`, `Gemfile`, `go.mod`, `Cargo.toml`, `composer.json`, `pom.xml`, `build.gradle`, `Dockerfile`, `docker-compose*`, `Package.swift`.
3. Find where it runs: `vercel.json`, `netlify.toml`, `fly.toml`, `render.yaml`, `railway.json`, `app.yaml`, `Procfile`, `serverless.yml`, `wrangler.toml`, `amplify.yml`, `*.tf`, `k8s/`, `helm/`, `.github/workflows/`, `.gitlab-ci.yml`, `cloudbuild.yaml`.
4. Find data stores and services: database clients and ORMs (Prisma, Drizzle, Sequelize, TypeORM, SQLAlchemy, ActiveRecord, Supabase, Firebase, Turso/libsql, Mongo, Redis), schema and migration folders, storage SDKs (S3, R2, GCS, Supabase Storage), and every third-party SDK in the dependency file.
5. List environment variable NAMES the code reads (`process.env.`, `import.meta.env.`, `os.environ`, `os.getenv`, `ENV[`, `System.getenv`) plus names in `.env.example`. Names reveal services (for example `STRIPE_SECRET_KEY`, `SENTRY_DSN`, `OPENAI_API_KEY`). Never read values.
6. Check what is tracked: `git ls-files | grep -iE '(^|/)\.env|\.pem$|\.p12$|\.key$|id_rsa|credentials|secret'`. A tracked real env or key file is a finding (cite the path only).

Write a short "What this repo is" paragraph from what you found: language, framework, hosting, database, auth provider, notable services.

## Step 2. Gather the evidence, item by item

For each item: run the searches, open every promising hit, decide whether it is production code, and record citations. Search terms below are starting points; adapt them to the stack you found. Use case-insensitive search and exclude `node_modules`, `vendor`, `dist`, `build`, `.next`, `coverage` and lockfiles.

### 1. Authentication
- Look for: auth libraries and providers (NextAuth/Auth.js, Clerk, Auth0, Supabase Auth, Firebase Auth, Cognito, Lucia, Passport, Devise, Django auth, Okta, WorkOS), login routes, session or JWT handling, password hashing (bcrypt, argon2, scrypt, pbkdf2), MFA or TOTP (`totp`, `otp`, `webauthn`, `passkey`, `mfa`, `2fa`), SSO or SAML, magic links, API keys for machine clients.
- Strong evidence: the middleware or handler that rejects unauthenticated requests; where passwords are hashed; session cookie flags (`httpOnly`, `secure`, `sameSite`); token expiry.
- Not evidence: a dependency that is never imported; a login page with no server check behind it.
- If auth is delegated to a provider, password storage and MFA options are the provider's. Say so and mark those parts OUTSIDE THE CODE.
- If there is no user login at all (a public tool, an API with no accounts), say that clearly. It is a valid answer.

### 2. Authorization and access control
- Look for: role or permission checks (`role`, `isAdmin`, `permissions`, `can(`, `authorize`, `policy`, `scope`), tenant or owner checks (`userId ==`, `owner_id`, `org_id`, `where: { userId`), row level security (`enable row level security`, `create policy`, `auth.uid()`), Firebase security rules, admin routes and how they are protected.
- Strong evidence: a server-side check before data is read or changed; RLS policies in migrations.
- Not evidence: hiding a button in the UI; a role field in a type definition with no check that uses it.
- Note any route that reads or writes user data without an owner or role check. Cite it and phrase it as "no check found at path:line", not as a confirmed vulnerability.

### 3. Encryption in transit
- Look for: HTTPS redirects, `Strict-Transport-Security` (HSTS) headers, `secure` cookies, TLS settings, database URLs or client options with `sslmode=require` / `ssl: true`, `http://` URLs used for production APIs, webhook endpoints.
- Platform default: Vercel, Netlify, Cloudflare Pages, Fly, Render and similar serve HTTPS by default. If that is the only basis, the status is OUTSIDE THE CODE ("served by <platform>, which provides HTTPS; confirm in the platform's docs") and the code evidence is the config file that shows the platform.
- Not evidence: the presence of `https://` URLs in code.

### 4. Encryption at rest and key management
- Look for: field-level encryption (`encrypt(`, `crypto.createCipheriv`, `AES`, `kms`, `pgcrypto`, `sodium`, `fernet`), KMS or Vault clients, encrypted storage options in IaC (`encrypted = true`, `kms_key_id`, `server_side_encryption`).
- Most managed databases and storage encrypt at rest by default, but that is a provider fact, not a code fact. Without IaC or code that sets it, the status is OUTSIDE THE CODE: name the provider and say "check the provider's security page or SOC 2 report".
- Never write "data is encrypted at rest" from code alone unless a cited line sets it. The same goes for the draft answer: do not state a provider's encryption as fact ("encryption is provided by <host>"); write "<host> states it encrypts data at rest; confirm on its security page before you answer".

### 5. Hosting and where data lives
- Look for: hosting config (file names in Step 1), region settings (`regions` in vercel.json are function regions, `primary_region` in fly.toml, `region` in IaC or SDK config, `location`, `AWS_REGION`), database host names that reveal a region, storage bucket regions.
- Be precise about what a region setting covers: a function region is not the database region.
- If no region is in the code, status OUTSIDE THE CODE: "check the region of <database> and <host> in their dashboards".

### 6. Personal data stored and third parties that receive it
- Look for: schema and migrations (tables and columns such as email, name, phone, address, ip, date_of_birth, payment, ssn, health), forms and API inputs that collect personal data, analytics and tracking (Google Analytics, PostHog, Segment, Mixpanel, Plausible, Vercel Analytics, Hotjar, Clarity), error tracking (Sentry, Datadog, LogRocket, Bugsnag), email (Resend, SendGrid, Postmark, Mailgun, SES), payments (Stripe, Paddle, Lemon Squeezy), AI APIs, storage, CRM.
- Output: a list of personal data fields with `path:line` to the schema, and a list of third parties the code sends data to, each with the import or call site and what data reaches it as far as the code shows. This list is the draft of a subprocessor list; say it is a draft.
- Note payment card handling: if card data goes straight to a hosted checkout or Stripe Elements, the app never sees card numbers. Cite the call.

### 7. Backups and recovery
- Look for: backup scripts or jobs (`pg_dump`, `mysqldump`, `backup`, `snapshot`, `restore`), scheduled jobs that run them (cron files, workflow schedules, `vercel.json` crons), IaC backup settings (`backup_retention_period`, `point_in_time_recovery`, `deletion_protection`), documented restore steps.
- Usually OUTSIDE THE CODE: managed databases run backups on a plan basis. Say "check <provider> backup and point-in-time recovery settings for your plan" and mark the restore test as You answer this.

### 8. Logging and monitoring
- Look for: logging libraries (pino, winston, bunyan, structlog, logging config), error tracking init (Sentry, Datadog, Bugsnag), audit log tables or functions (`audit`, `activity_log`, `events` tables recording who did what), uptime or health checks, alerting.
- Distinguish three things in the answer: application logs, error tracking, and an audit trail of user or admin actions. Most small apps have the first two and not the third. Say which exist.
- Check whether obvious personal data or tokens are logged (for example `console.log(req.body)` or logging full user objects in request handlers). Cite and flag, do not print the data.
- Log retention is set in the provider, so it is OUTSIDE THE CODE unless configured in the repo.

### 9. Dependency and vulnerability management
- Look for: lockfiles (pinned versions), `.github/dependabot.yml`, `renovate.json`, `npm audit` / `pnpm audit` / `pip-audit` / `bundle audit` / `osv-scanner` / `trivy` / `snyk` / `semgrep` / CodeQL in CI workflows, `SECURITY.md`.
- Be exact: Dependabot or Renovate config means automated update pull requests; an audit step in CI means scanning on each build; CodeQL or Semgrep means static analysis. A lockfile alone means reproducible installs, not scanning.
- Whether alerts are turned on in the GitHub or GitLab settings is OUTSIDE THE CODE.

### 10. Secrets handling
- Look for: how secrets reach the app (environment variables, a secret manager client such as AWS Secrets Manager, Doppler, 1Password, Vault, Infisical), `.gitignore` entries for `.env*`, tracked env or key files (Step 1, item 6), hardcoded credentials in source (`sk_live_`, `sk_test_`, `AKIA`, `ghp_`, `xox`, `-----BEGIN`, `api_key = "`, `password = "`, long random strings assigned to key-like names).
- `git ls-files` and a search of tracked files cover the current commit only. A secret removed in a later commit is still in history. Say "none found in tracked files at this commit; git history not scanned" and suggest a history scan (for example `gitleaks detect --redact`) as a gap, unless you actually scanned history.
- Publishable keys are public by design (Stripe `pk_`, Supabase anon key, Firebase web config, Google Maps browser keys with referrer limits). Do not report them as leaks. Note when security then depends on another control (Supabase anon key relies on RLS).
- Secrets sent to the browser: any secret-looking variable exposed through a public prefix (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`, `EXPO_PUBLIC_`, `REACT_APP_`). Cite it.
- Key rotation and who can read production secrets are OUTSIDE THE CODE.

### 11. Change management and secure development
- Look for: CI workflows that run tests, linting or type checks on pull requests; `CODEOWNERS`; pull request templates; branch or environment config for staging and production; database migration tooling; test folders and roughly how many test files exist.
- Branch protection and required reviews are repository settings: OUTSIDE THE CODE. Commit history can show whether merges go through pull requests (`git log --merges --oneline | head`), which is supporting evidence, not proof. Skip this on a shallow clone (Step 1).
- Test files existing is not the same as tests running. Without CI config, say "a test suite exists; nothing in the repo runs it automatically" and put "do you run tests before each deploy" under You answer this.

### 12. Application security controls
- Look for: security headers (`Content-Security-Policy`, `X-Frame-Options`, `frame-ancestors`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) in middleware, framework config or host config; input validation (zod, yup, joi, pydantic, class-validator, strong params); parameterized queries versus string-built SQL; CSRF protection; CORS settings (flag `*` with credentials); rate limiting (`ratelimit`, `upstash`, `express-rate-limit`, `slowapi`); file upload limits; webhook signature checks (for example `stripe.webhooks.constructEvent`).
- Cite what exists and list what was searched for and not found.

### 13. Data retention and deletion
- Look for: account deletion endpoints, cascade deletes in schema (`onDelete: Cascade`, `ON DELETE CASCADE`), scheduled cleanup jobs, TTL settings, data export endpoints, soft-delete flags (`deleted_at`) and whether anything ever hard-deletes.
- Soft delete is not deletion; say so if that is all there is.

### 14. Incident response and security contact
- Look for: `SECURITY.md`, `/.well-known/security.txt`, a security or vulnerability-report email or page, status page config, runbooks in `docs/`.
- The incident response plan itself is a company document: You answer this.

### 15. AI and model use
- Look for: AI SDKs and calls (OpenAI, Anthropic, Google Gemini or Vertex, Mistral, Cohere, Replicate, Hugging Face, Bedrock, Azure OpenAI, local model runners), what data goes into prompts (user content, personal data, files), whether outputs are stored, and any vendor settings in code that relate to data retention or training.
- Whether the vendor trains on API data is a vendor terms question: OUTSIDE THE CODE, name the vendor.
- If no AI calls exist, say so; HECVAT and newer SIG editions ask.

## Step 3. Questions the code cannot answer

Every questionnaire also asks things no repository can show. List them in the sheet under "You answer this", so the founder sees the whole job: written security policies, employee background checks and security training, MFA on company accounts (GitHub, cloud console, database dashboard, domain registrar, email), device security (disk encryption, screen lock), penetration tests, cyber insurance, SOC 2 or ISO status, past incidents, vendor review process, business continuity plan, physical office security.

## Step 4. Map each item to the questionnaire

Questionnaire Rescue and most reviewers think in the sections of the big three questionnaires. Put the matching section names under each item. Section names only: do not reproduce question text from SIG, CAIQ or HECVAT, which are licensed documents.

| # | Evidence item | SIG Lite domain | CAIQ v4 domain | HECVAT 4 section |
|---|---|---|---|---|
| 1 | Authentication | Access Control | IAM | Product: Authentication, Authorization, and Account Management |
| 2 | Authorization and access control | Access Control | IAM, DSP | Product: Authentication, Authorization, and Account Management; Infrastructure: Application/Service Security |
| 3 | Encryption in transit | Network Security | CEK, IVS | Product: Data; Infrastructure: Application/Service Security |
| 4 | Encryption at rest and keys | Information Assurance; Cloud Hosting Services | CEK | Product: Data; Infrastructure: Datacenter |
| 5 | Hosting and data location | Cloud Hosting Services; Physical and Environmental Security | DSP, DCS | Infrastructure: Datacenter; Privacy: International Privacy |
| 6 | Personal data and third parties | Privacy Management; Nth Party Management; Supply Chain Risk Management | DSP, STA | Product: Data; Organization: Assessment of Third Parties; Privacy: Privacy of Third Parties, Privacy of Sensitive Data |
| 7 | Backups and recovery | Operational Resilience | BCR | Product: Data |
| 8 | Logging and monitoring | IT Operations Management; Threat Management | LOG | Product: Authentication, Authorization, and Account Management; Infrastructure: Firewalls, IDS, IPS, and Networking |
| 9 | Dependency and vulnerability management | Threat Management; Application Security | TVM, AIS | Infrastructure: Vulnerability Management; Organization: Change Management |
| 10 | Secrets handling | Access Control; Application Security | CEK, IAM | Product: Data; Infrastructure: Datacenter |
| 11 | Change management and secure development | Application Security; IT Operations Management | CCC, AIS | Organization: Change Management; Infrastructure: Application/Service Security |
| 12 | Application security controls | Application Security; Network Security | AIS | Infrastructure: Application/Service Security; Firewalls, IDS, IPS, and Networking |
| 13 | Data retention and deletion | Privacy Management; Asset and Information Management | DSP | Product: Data; Privacy: Data Privacy |
| 14 | Incident response and security contact | Cybersecurity Incident Management | SEF | Infrastructure: Incident Handling |
| 15 | AI and model use | Artificial Intelligence | DSP, STA (no AI domain in v4) | AI; Privacy: Privacy and AI |

CAIQ codes are the Cloud Controls Matrix v4 domains: IAM Identity and Access Management, DSP Data Security and Privacy Lifecycle Management, CEK Cryptography, Encryption and Key Management, IVS Infrastructure and Virtualization Security, DCS Datacenter Security, STA Supply Chain Management, Transparency and Accountability, BCR Business Continuity Management and Operational Resilience, LOG Logging and Monitoring, TVM Threat and Vulnerability Management, AIS Application and Interface Security, CCC Change Control and Configuration Management, SEF Security Incident Management, E-Discovery and Cloud Forensics.

## Step 5. Check your own work before writing

1. Re-open every cited `path:line` and confirm the line number and that it says what you claim. Fix or remove anything that does not hold. You may edit your own sheet to fix it.
2. Remove any citation from tests, examples, fixtures or dead code that you used as production evidence.
3. Search your draft for anything that looks like a credential value. Replace with `[redacted]`.
4. Search your draft for compliance words (compliant, certified, audited, attested, "SOC 2", "HIPAA", "GDPR", "secure") and make sure each appears only as a factual note or inside a "Do not claim" line.
5. Make sure every NOT FOUND lists what you searched.
6. Read each draft answer against its citations. Remove any word the citations do not support: "all", "every", "never", a human process, or a claim taken only from a code comment. In particular, never write "never committed" or "not in our repository history" unless you scanned the full history; write "none found in tracked files at this commit".

## Step 6. Write `security-evidence.md`

Use exactly this structure:

```markdown
# Security evidence sheet

- Repository: <name> at commit <short sha> (<commit date>)<, with uncommitted changes if any><; shallow clone, history not checked if so>
- Generated: <today's date> by <agent name> running Evidence Pass
- Scope: what the code in this repository shows. Not an audit, not a certification, and not a statement that the product is secure or compliant.

## What this repo is
<one short paragraph>

## Summary
| # | Item | Status | Draft answer |
|---|---|---|---|
| 1 | Authentication | FOUND | True today |
... one row per item ...

## Evidence

### 1. Authentication
**Status:** FOUND / PARTLY / NOT FOUND / OUTSIDE THE CODE / NOT USED
**What the code shows:**
- <claim> (`path/to/file.ts:42`)
**What the code does not show:**
- <gap, or "searched for X, Y, Z: not found">
**Who holds the rest:** <provider, dashboard or policy, if any>
**Draft answer (<label>):** <one or two sentences the founder can paste, written as fact, no overclaiming>
**Questionnaire sections:** SIG Lite: <domain>. CAIQ: <codes>. HECVAT: <section>.

... items 2 to 15 ...

## You answer this (the code cannot show these)
- <question topic>: <where the answer usually comes from> (<sections>)

## Gaps worth closing before the next questionnaire
1. <short, concrete fix, with the file it touches if any>

## Next step
Answer from this sheet directly, or paste it into Questionnaire Rescue at https://uxcontinuum.com/security-questionnaire together with the questionnaire, and a reviewer fills in the questionnaire from it plus an outside scan of the live app.
```

Keep table cells free of `|` characters (they break the table). Keep each draft answer short and factual.

## Step 7. Finish

Tell the user, in three or four lines:
- where the sheet is and how many items are FOUND, PARTLY, NOT FOUND and OUTSIDE THE CODE;
- the one or two gaps that matter most;
- that the sheet names internal files and services, so they should review it before sharing and keep it out of a public repository (they can add `security-evidence.md` to `.gitignore`; do not edit `.gitignore` yourself);
- that nothing left their machine except what their coding agent normally sends to its model provider while reading files.
