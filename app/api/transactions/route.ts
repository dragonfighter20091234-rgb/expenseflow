import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { transactionSchema } from "@/lib/validation";

export const runtime = "nodejs";
export async function GET() {
  const rows = await prisma.transaction.findMany({ orderBy: { occurredAt: "desc" }, take: 500 });
  return NextResponse.json(rows.map((row) => ({ ...row, amount: Number(row.amount) })));
}
export async function POST(request: Request) {
  const parsed = transactionSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid transaction", issues: parsed.error.issues }, { status: 400 });
  const row = await prisma.transaction.create({ data: { ...parsed.data, occurredAt: new Date(parsed.data.occurredAt) } });
  return NextResponse.json({ ...row, amount: Number(row.amount) }, { status: 201 });
}
