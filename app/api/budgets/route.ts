import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { budgetSchema } from "@/lib/validation";

export const runtime = "nodejs";
export async function GET() {
  const budgets = await prisma.budget.findMany({ orderBy: { category: "asc" } });
  return NextResponse.json(budgets.map((budget) => ({ ...budget, limit: Number(budget.limit) })));
}
export async function PUT(request: Request) {
  const parsed = budgetSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid budget", issues: parsed.error.issues }, { status: 400 });
  const budget = await prisma.budget.upsert({ where: { category: parsed.data.category }, create: parsed.data, update: { limit: parsed.data.limit } });
  return NextResponse.json({ ...budget, limit: Number(budget.limit) });
}
