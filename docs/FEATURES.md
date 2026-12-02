# Feature guide

## Overview

The dashboard cards summarize current-month income, expenses, and net savings. Charts offer a quick visual read of cash flow and spending categories.

## Transactions

Use **Add transaction** to record an expense or income. Search matches titles and categories. The activity filter cycles through all activity, expenses, and income. Export downloads the visible rows as UTF-8 CSV with escaped fields.

## Budgets

Monthly category limits show spent amounts, remaining room, and whether a category is over limit. Budget editing is represented in the UI and is planned for a future iteration; API persistence is already available.

## Demo data and privacy

The sample records are illustrative and stored in the current browser after the first load. Clearing `expenseflow:transactions:v1` from local storage restores the starter dataset. Do not use a public unauthenticated deployment for private financial data.
