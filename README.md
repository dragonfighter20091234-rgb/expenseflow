# ExpenseFlow

ExpenseFlow is a polished personal finance dashboard for tracking income and expenses, understanding category trends, setting monthly budgets, and exporting transaction history.

![ExpenseFlow dashboard](docs/screenshots/expenseflow-dashboard.png)

## Features

- Monthly overview for balance, income, spending, and savings.
- Recent transaction search and income/expense filtering.
- Add income or expenses with category, date, and note.
- Cash flow and category breakdown visualizations.
- Category budget progress and overspend indicators.
- CSV export with safe quoting for commas and quotes.
- Browser-local demo mode with sample data; entries persist in local storage.
- PostgreSQL data model and JSON API using Prisma ORM 6.
- Responsive layout and reduced-motion support.

## Quick start

Requirements: Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The demo dashboard works without a database; its browser data remains on the current device.

## PostgreSQL mode

```bash
Copy-Item .env.example .env.local
docker compose up -d
npm run db:generate
npm run db:migrate
npm run dev
```

The Prisma-backed endpoints are `GET/POST /api/transactions`, `DELETE /api/transactions/:id`, and `GET/PUT /api/budgets`. Requests are validated with Zod. Use a private, trusted deployment only: this MVP has no authentication or per-user isolation. Do not put real financial information on a public instance.

## Architecture

- `app/`: Next.js App Router page, styles, and Node.js route handlers.
- `components/dashboard.tsx`: responsive interactive dashboard and browser demo mode.
- `lib/domain.ts`: pure totals, budget progress, and CSV utilities.
- `lib/validation.ts`: request schemas shared by API handlers.
- `prisma/schema.prisma`: PostgreSQL models and indexes.
- `tests/`: unit coverage for calculations, CSV escaping, and input validation.

See [Architecture](docs/ARCHITECTURE.md), [Features](docs/FEATURES.md), and [Testing](docs/TESTING.md).

## Development

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Please keep secrets and private financial records out of issues, screenshots, and commits.

## License

MIT. See [LICENSE](LICENSE).

