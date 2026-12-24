# Sample: two items from a real Evidence Pass run

Unedited excerpt from a run on one of our own small apps (Notice Math, a static site with Vercel functions) on 2026-12-24, using Claude Code. The full sheet has 15 items plus the "You answer this" list and the gaps list.

## Summary
| # | Item | Status | Draft answer |
|---|---|---|---|
| 1 | Authentication | NOT USED | True today |
| 2 | Authorization and access control | PARTLY | True once you move the pack unlock to the server |
| 3 | Encryption in transit | OUTSIDE THE CODE | You answer this |
| 4 | Encryption at rest and keys | NOT USED | True today |
| 5 | Hosting and data location | OUTSIDE THE CODE | You answer this |
| 6 | Personal data and third parties | FOUND | True today |
| 7 | Backups and recovery | NOT USED | True today |
| 8 | Logging and monitoring | PARTLY | True today |
| 9 | Dependency and vulnerability management | PARTLY | Do not claim |
| 10 | Secrets handling | FOUND | True today |
| 11 | Change management and secure development | PARTLY | You answer this |
| 12 | Application security controls | PARTLY | True today |
| 13 | Data retention and deletion | PARTLY | True today |
| 14 | Incident response and security contact | NOT FOUND | Do not claim |
| 15 | AI and model use | NOT USED | True today |

### 9. Dependency and vulnerability management
**Status:** PARTLY
**What the code shows:**
- One runtime dependency, pinned to an exact version (`package.json:11`). There is a lockfile, `package-lock.json` (lockfileVersion 3), and installs use `npm ci` (`vercel.json:4`).
**What the code does not show:**
- No `.github/` directory, no `dependabot.yml`, no `renovate.json`, no CI audit step (npm audit, snyk, osv-scanner, trivy, semgrep, CodeQL): not found.
**Who holds the rest:** GitHub repository settings (Dependabot alerts may be on without a config file).
**Draft answer (Do not claim):** Do not claim automated dependency or vulnerability scanning. Accurate answer today: "The application has one runtime dependency, pinned by lockfile. Automated update and scanning tooling is not yet configured." Add "planned by <date>" if you plan to.
**Questionnaire sections:** SIG Lite: Threat Management; Application Security. CAIQ: TVM, AIS. HECVAT: Infrastructure: Vulnerability Management; Organization: Change Management.

### 11. Change management and secure development
**Status:** PARTLY
**What the code shows:**
- A test suite: 8 files in `test/`, run by `npm test` (`package.json:8`). It covers the payment refusals, the paid-letter checks and the input parsing (examples in item 2).
- `README.md:5` says the site deploys on push to `main`. That is a document's statement, and the deploy hook itself is Vercel configuration.
**What the code does not show:**
- No CI config (no `.github/workflows`, `.gitlab-ci.yml`), so nothing in the repo runs the tests automatically. No `CODEOWNERS` and no pull request template. Merge history not checked (shallow clone).
- No separate staging configuration found.
**Who holds the rest:** GitHub branch protection and review settings. Vercel deploy and preview settings. Your own release practice.
**Draft answer (You answer this):** A test suite exists, but nothing in the repository runs it automatically. Describe your own review and testing practice before you answer.
**Questionnaire sections:** SIG Lite: Application Security; IT Operations Management. CAIQ: CCC, AIS. HECVAT: Organization: Change Management; Infrastructure: Application/Service Security.

