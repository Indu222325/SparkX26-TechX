# Sharewise 🌿
**Share more. Waste less.**
A safety-first surplus food redistribution platform for Colombo · SparkX '26 · Team TechX

![Status](https://img.shields.io/badge/status-proposal-orange) ![Stage](https://img.shields.io/badge/SparkX'26-Submission%201-green)

---

## The problem
Every day, restaurants, bakeries, hotels and supermarkets in Colombo are left with unsold food that is still safe to eat. Nearby welfare centres, elders' homes and community kitchens could use it. Most of this food is thrown away because nobody can, within a few safe hours:
- find a recipient that can **store and use** it,
- arrange **suitable transport**, and
- keep a **record** of what was actually delivered.

Published data puts Sri Lanka's food waste at about 3,955 tonnes a day. About 353 tonnes of that comes from the Colombo Municipal Council area. See the [proposal PDF](docs/submission_1/SparkX26submission_1_TechX.pdf) for sources.

## Our solution
Sharewise coordinates the whole chain, not just a "food available" listing:

| Step | What happens |
|---|---|
| 1. List | Donor enters food type, quantity, use-by / best-before date and storage need |
| 2. Safety gate | Fixed rules return **ACCEPT / RESTRICT / REJECT / REVIEW**, always with a reason |
| 3. Match | Only verified recipients with the right storage and a safe travel time see the offer |
| 4. Allocate | Each share is capped at `MIN(need, storage, available stock)` |
| 5. Verify | Separate PINs at pickup and at delivery; only verified quantities count as impact |

## Core principles
- **Safety before speed.** AI never decides whether food is safe. Rules and trained people do.
- **Fair allocation.** Capacity-aware sharing instead of first-come-first-served.
- **Accountability.** Listed, collected and delivered quantities are kept separate.
- **Privacy by design.** Only aggregate data about recipients; no names or photos of residents.
- **Honest evidence.** We clearly separate published data, assumptions and our own findings.

## Repository structure
```
docs/
  submission_1/   Proposal PDF (Submission 1)
  scope.md        What we will and will not build first
  safety-and-trust.md
  roadmap.md
research/
  research-plan.md
  interview-guide.md
README.md
```

## Project status
| Item | Status |
|---|---|
| Problem & solution proposal | ✅ Submitted (tag `submission_1`) |
| User research (interviews / survey) | ⏳ Planned before Submission 2 |
| UI/UX screens | ⏳ Submission 2 |
| Working prototype | ⏳ Submission 4 |

No working application, backend or trained model exists yet. Everything here is a proposal.

## Planned technology (proposed)
Responsive web app (React PWA), Firebase or Supabase for login and data, OpenStreetMap / OSRM for distance and travel time, and safety rules written as plain, testable code.

## Team
**Team TechX** (SparkX '26, organised by the Computer Science Society, University of Colombo)

## AI use
AI tools (Claude) were used for research support and editing. Full disclosure is in the submission PDF.
