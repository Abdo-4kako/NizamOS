import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tenantId = searchParams.get("tenantId");
  if (!tenantId) return NextResponse.json({ error: "Required" }, { status: 400 });
  const employees = await prisma.employee.findMany({ where: { tenantId } });
  return NextResponse.json(employees);
}

export async function POST(req: Request) {
  const body = await req.json();
  const employee = await prisma.employee.create({
    data: {
      tenantId: body.tenantId,
      name: body.name,
      position: body.position,
      baseSalary: Number(body.baseSalary),
      department: body.department,
    },
  });
  return NextResponse.json(employee);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Required" }, { status: 400 });
  await prisma.employee.delete({ where: { id } });
  return NextResponse.json({ success: true });
}