# Contributing

Thanks for helping improve ExpenseFlow.

1. Fork the repository and create a focused branch.
2. Install Node.js 22 or newer and run `npm ci`.
3. Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` before opening a pull request.
4. For API or Prisma changes, start PostgreSQL with `docker compose up -d`, set `DATABASE_URL`, and run `npm run db:migrate`.
5. Include tests for changed calculations, validation, and API behavior. Never include personal financial data or secrets in commits.

Please describe the user problem, the change, and how you verified it. Keep pull requests small and accessible.
