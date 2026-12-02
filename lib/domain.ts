export type TransactionType = "INCOME" | "EXPENSE";
export type Transaction = { id: string; title: string; amount: number; type: TransactionType; category: string; occurredAt: string; note?: string };
export type Budget = { category: string; limit: number };

export const categories = ["Food & drink", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Salary", "Other"];

export function summarize(transactions: Transaction[]) {
  const now = new Date();
  const thisMonth = transactions.filter((item) => {
    const date = new Date(item.occurredAt);
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  });
  const income = thisMonth.filter((item) => item.type === "INCOME").reduce((sum, item) => sum + item.amount, 0);
  const expenses = thisMonth.filter((item) => item.type === "EXPENSE").reduce((sum, item) => sum + item.amount, 0);
  const byCategory = new Map<string, number>();
  for (const item of thisMonth.filter((row) => row.type === "EXPENSE")) byCategory.set(item.category, (byCategory.get(item.category) ?? 0) + item.amount);
  return { income, expenses, saved: income - expenses, byCategory: [...byCategory].map(([category, amount]) => ({ category, amount })).sort((a, b) => b.amount - a.amount) };
}

export function csvFor(transactions: Transaction[]) {
  const cell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
  return [
    ["Date", "Description", "Category", "Type", "Amount", "Note"].map(cell).join(","),
    ...transactions.map((row) => [row.occurredAt.slice(0, 10), row.title, row.category, row.type, row.amount.toFixed(2), row.note ?? ""].map(cell).join(",")),
  ].join("\r\n");
}

export function budgetProgress(budget: Budget, transactions: Transaction[]) {
  const now = new Date();
  const spent = transactions.filter((row) => {
    const date = new Date(row.occurredAt);
    return row.type === "EXPENSE" && row.category === budget.category && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  }).reduce((sum, row) => sum + row.amount, 0);
  return { spent, percent: budget.limit <= 0 ? 0 : Math.min(100, Math.round((spent / budget.limit) * 100)), over: spent > budget.limit };
}
