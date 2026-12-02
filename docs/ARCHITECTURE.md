# Architecture

ExpenseFlow is a Next.js App Router application. A client dashboard starts with deterministic sample records and persists demo edits in local storage. A separate REST API uses Prisma ORM 7 and PostgreSQL when an operator configures `DATABASE_URL`.

## Data flow

The dashboard computes month-to-date totals and category aggregates from transaction records with pure functions in `lib/domain.ts`. The same functions support unit tests and CSV generation. API handlers validate JSON using Zod before Prisma writes. Amounts are stored as PostgreSQL `numeric(12,2)` and serialized as JavaScript numbers in responses.

## Storage model

`Transaction` stores a title, signed-by-type decimal amount, category, occurrence date, optional note, and audit timestamps. Indexes support date-range and category/type lookups. `Budget` stores one monthly limit per category.

## Boundaries

The demo interface is local to one browser and does not call the API automatically. The API is a single-user foundation with no authentication or account ownership. Add identity, authorization, and data migrations before hosting it for multiple people or storing sensitive records. No financial institution connection is included.
