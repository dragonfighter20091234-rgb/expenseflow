import type { Budget, Transaction } from "./domain";

const date = (sampleDay: number) => {
  const now = new Date();
  const day = Math.max(1, Math.ceil((sampleDay / 20) * now.getDate()));
  return new Date(now.getFullYear(), now.getMonth(), day, 12).toISOString();
};
export const demoTransactions: Transaction[] = [
  { id: "t1", title: "Monthly salary", amount: 84000, type: "INCOME", category: "Salary", occurredAt: date(1), note: "Acme Studio" },
  { id: "t2", title: "Apartment rent", amount: 22000, type: "EXPENSE", category: "Bills", occurredAt: date(2) },
  { id: "t3", title: "Weekly groceries", amount: 2860, type: "EXPENSE", category: "Food & drink", occurredAt: date(3) },
  { id: "t4", title: "Metro card", amount: 950, type: "EXPENSE", category: "Transport", occurredAt: date(5) },
  { id: "t5", title: "New headphones", amount: 4299, type: "EXPENSE", category: "Shopping", occurredAt: date(7) },
  { id: "t6", title: "Freelance project", amount: 12500, type: "INCOME", category: "Salary", occurredAt: date(9), note: "Brand refresh" },
  { id: "t7", title: "Dinner with friends", amount: 1840, type: "EXPENSE", category: "Food & drink", occurredAt: date(10) },
  { id: "t8", title: "Electricity", amount: 1780, type: "EXPENSE", category: "Bills", occurredAt: date(12) },
  { id: "t9", title: "Yoga membership", amount: 2200, type: "EXPENSE", category: "Health", occurredAt: date(14) },
  { id: "t10", title: "Weekend cinema", amount: 720, type: "EXPENSE", category: "Entertainment", occurredAt: date(16) },
  { id: "t11", title: "Coffee & pastry", amount: 340, type: "EXPENSE", category: "Food & drink", occurredAt: date(18) },
  { id: "t12", title: "Cab ride", amount: 480, type: "EXPENSE", category: "Transport", occurredAt: date(20) },
];
export const demoBudgets: Budget[] = [
  { category: "Food & drink", limit: 9000 }, { category: "Transport", limit: 4500 }, { category: "Shopping", limit: 8000 }, { category: "Bills", limit: 28000 },
];
