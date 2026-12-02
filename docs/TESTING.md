# Testing

Run the automated checks from the project root:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

The unit suite covers monthly totals, category ordering, budget threshold math, CSV quoting, and request schema validation. GitHub Actions runs these checks for pushes to `main` and pull requests.

For a manual UI smoke check, start `npm run dev`, add an income row and an expense, search by title, cycle the type filter, and export the visible rows. Refresh the page to confirm browser demo data persists. For API checks, run PostgreSQL and Prisma migrations first, then call the endpoints with `curl` or an API client.
