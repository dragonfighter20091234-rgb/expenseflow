import { describe, expect, it } from "vitest";
import { budgetProgress, csvFor, summarize, type Transaction } from "../lib/domain";

const currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 3, 12).toISOString();
const rows: Transaction[] = [
  { id: "1", title: "Payday", amount: 50000, type: "INCOME", category: "Salary", occurredAt: currentMonth },
  { id: "2", title: "Lunch", amount: 500, type: "EXPENSE", category: "Food & drink", occurredAt: currentMonth, note: "Cafe, " + '"Central"' },
  { id: "3", title: "Train", amount: 100, type: "EXPENSE", category: "Transport", occurredAt: currentMonth },
];

describe("finance calculations", () => {
  it("summarizes income, expenses, savings, and sorted categories", () => {
    expect(summarize(rows)).toEqual({ income: 50000, expenses: 600, saved: 49400, byCategory: [{ category: "Food & drink", amount: 500 }, { category: "Transport", amount: 100 }] });
  });
  it("calculates budget progress and identifies overspending", () => {
    expect(budgetProgress({ category: "Food & drink", limit: 400 }, rows)).toMatchObject({ spent: 500, percent: 100, over: true });
  });
  it("exports valid escaped CSV with a header", () => {
    const csv = csvFor(rows.slice(1, 2));
    expect(csv.split("\r\n")).toHaveLength(2);
    expect(csv).toContain('"Cafe, ""Central"""');
    expect(csv.startsWith('"Date","Description","Category"')).toBe(true);
  });
});
