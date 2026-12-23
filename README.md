# ThervuTholan (தேர்வுத் தோழன்)

ThervuTholan, or TT, means "exam companion". It is an exam practice website for Tamil Nadu State Board students, starting with 10th and 12th in English medium.

> **Status:** planning and early development. There is nothing to run yet.

## What it will do

- **Daily tests:** short tests that start with one-mark questions.
- **Mistake practice:** a question answered wrongly comes back until the student learns it.
- **Written answers:** students write on paper and upload photos. AI suggests marks for each step with a reason, and a teacher approves the marks before the student sees them.
- **Lost marks:** every lost mark becomes daily practice, and a re-test shows whether the marks have come back.
- **For schools:** question papers, marking schemes and reports on each student's weak chapters.

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Java 21, Spring Boot, Maven |
| Database | PostgreSQL, Flyway |
| Login | Spring Security, JWT |
| File storage | MinIO locally, S3-compatible storage when deployed |

The code will live in `frontend/` and `backend/`. Setup steps will be added here by the first setup issues.

## How the work is organised

- **Milestones** are two-week sprints.
- **Epics** are large features. Each one lists its smaller issues.
- **Issues** are small enough to finish in one day or less.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you start an issue.
