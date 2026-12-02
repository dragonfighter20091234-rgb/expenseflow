import { describe, expect, it } from "vitest";
import { budgetSchema, transactionSchema } from "../lib/validation";

describe("request validation", () => {
  it("accepts a well-formed expense and rejects non-positive amounts", () => {
    const valid = { title: "Coffee", amount: 240, type: "EXPENSE", category: "Food & drink", occurredAt: new Date().toISOString() };
    expect(transactionSchema.safeParse(valid).success).toBe(true);
    expect(transactionSchema.safeParse({ ...valid, amount: -2 }).success).toBe(false);
  });
  it("requires positive budget limits", () => {
    expect(budgetSchema.safeParse({ category: "Food & drink", limit: 9000 }).success).toBe(true);
    expect(budgetSchema.safeParse({ category: "Food & drink", limit: 0 }).success).toBe(false);
  });
});
