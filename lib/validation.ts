import { z } from "zod";

export const transactionSchema = z.object({
  title: z.string().trim().min(1).max(100),
  amount: z.number().positive().max(99_999_999),
  type: z.enum(["INCOME", "EXPENSE"]),
  category: z.string().trim().min(1).max(40),
  occurredAt: z.iso.datetime(),
  note: z.string().trim().max(500).optional(),
});
export const budgetSchema = z.object({ category: z.string().trim().min(1).max(40), limit: z.number().positive().max(99_999_999) });
