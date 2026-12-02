import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const deleted = await prisma.transaction.deleteMany({ where: { id } });
  return deleted.count ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Transaction not found" }, { status: 404 });
}
