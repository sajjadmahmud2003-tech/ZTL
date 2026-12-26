# SkillBridge BD — AI School Workforce & Skills Alignment Platform

**Teach what jobs need, and show the proof.**

SkillBridge BD aligns Computer Science and Business curricula in Bangladesh with live labour-market demand using employer requirements, bilingual (English & Bangla) skill extraction, deterministic curriculum gap scoring, career coaching, and consent-gated graduate outcome tracking.

---

## Run Steps (Local)

**Prerequisites:** Node.js 22.18+ or 24+ (uses built-in `node:sqlite` and `node:test`, no native C++ build tools required).

```bash
# 1. Install dependencies
npm install

# 2. Run pure domain calculation unit tests
npm test

# 3. Build production bundle
npm run build

# 4. Start production server (http://localhost:3000)
npm run start
```

Optional environment variable (never committed; leave unset to run with the built-in Rule-based fallback):
- `GEMINI_API_KEY`: optional Gemini API key for Agent A / C enhancement (15s timeout with automatic fallback).

---

## Architecture

- **Frontend (Next.js App Router + Tailwind CSS):** 20 public routes (`/`, `/app`, `/app/employer`, `/app/demand`, `/app/curriculum`, `/app/admin-review`, `/app/student`, `/app/coach`, `/app/outcomes`, `/features`, `/demo-user`, `/demo-admin`, `/admin`, `/data`, `/security`, `/architecture`, `/presentation`, `/pitchdeck`, `/launch`, `/audit`), responsive from 360 px mobile to desktop, English with Bangla (`বাংলা`) menu and coach.
- **Server Functions (`src/app/api/**`):**
  - Server-side RBAC (`src/lib/auth.ts`) enforcing `student`, `department_head`, `employer`, and `admin` permissions on every mutating and privileged endpoint.
  - Pure deterministic calculation engine (`src/lib/calculations.ts`) computing Demand, Target Level, Coverage, Alignment Score, Gap Priority, Student Match, and Placement Rate.
- **Database (`node:sqlite`, `src/lib/db.ts`):** 15 relational tables seeded idempotently with synthetic demo data (2 institutions, 2 programs, 24 courses, 60 bilingual skills + aliases, 15 fictional employers, 40 postings, 40 pseudonymous students, 80 graduate outcomes).
- **Bounded AI Agents (`src/lib/agents.ts`):**
  - **Agent A (Skill Extractor):** Extracts up to 15 skills with exact substring evidence sentences; screens for prompt injection, discriminatory criteria, and unrealistic entry-level Level 5 asks.
  - **Agent B (Gap Explainer):** Read-only 60-word explanations citing retrieved posting & course IDs.
  - **Agent C (Career Coach):** English & Bangla 3-step plans (max 180 words, no PII, 6-turn session memory, no-data guard, human-advisor safety redirect).
  - **Rule-based Fallback:** Runs automatically when no API key is configured, on timeout (15s), or after rate/daily caps.

---

## Known Limits

- **Synthetic demo dataset:** 40 postings, 40 students, and 80 outcomes are synthetic; real-world deployment requires university and employer data onboarding.
- **Extraction accuracy:** Rule-based fallback extraction relies on the seeded taxonomy and aliases (`skill_aliases`) and may miss unseen slang until admins approve new aliases.
- **Sample bias:** Submitted employer postings can over-represent formal urban employers (Dhaka, Gazipur, Chattogram) and under-represent informal jobs.
- **Demo access:** Public demo routes (`/demo-user`, `/demo-admin`, role switcher) intentionally omit a password login wall for evaluation; production use requires institutional SSO and legal review under Bangladesh personal data protection legislation.
