import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";
import { auth } from "@/lib/auth";
import { invalidateMembersCache } from "@/lib/data/cms";
import type { SanggunianMemberData } from "@/types";

const MEMBERS_PATH = path.join(process.cwd(), "src/lib/data/sanggunian-members.json");
const UNAUTHORIZED = NextResponse.json({ error: "Unauthorized" }, { status: 401 });

async function requireAuth() {
  const session = await auth();
  return session?.user ? session : null;
}

function readMembers(): SanggunianMemberData[] {
  return JSON.parse(fs.readFileSync(MEMBERS_PATH, "utf-8"));
}

function writeMembers(members: SanggunianMemberData[]): void {
  fs.writeFileSync(MEMBERS_PATH, JSON.stringify(members, null, 2), "utf-8");
  invalidateMembersCache();
}

export async function GET() {
  if (!(await requireAuth())) return UNAUTHORIZED;
  const members = readMembers();
  return NextResponse.json(members);
}

export async function POST(request: NextRequest) {
  if (!(await requireAuth())) return UNAUTHORIZED;
  const body = await request.json();
  const members = readMembers();

  const newMember: SanggunianMemberData = {
    id: body.id || `member-${Date.now()}`,
    name: body.name || "",
    honorific: body.honorific || "",
    position: body.position || "",
    committee: body.committee || "",
    photo: body.photo || "",
    order: body.order ?? members.length + 1,
    isExOfficio: body.isExOfficio ?? false,
    exOfficioTitle: body.exOfficioTitle,
  };

  members.push(newMember);
  writeMembers(members);
  return NextResponse.json(newMember, { status: 201 });
}

export async function PUT(request: NextRequest) {
  if (!(await requireAuth())) return UNAUTHORIZED;
  const body = await request.json();
  if (!body.id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const members = readMembers();
  const index = members.findIndex((m) => m.id === body.id);
  if (index === -1) {
    return NextResponse.json({ error: "Member not found" }, { status: 404 });
  }

  members[index] = { ...members[index], ...body };
  writeMembers(members);
  return NextResponse.json(members[index]);
}

export async function DELETE(request: NextRequest) {
  if (!(await requireAuth())) return UNAUTHORIZED;
  const { searchParams } = request.nextUrl;
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  let members = readMembers();
  const before = members.length;
  members = members.filter((m) => m.id !== id);

  if (members.length === before) {
    return NextResponse.json({ error: "Member not found" }, { status: 404 });
  }

  writeMembers(members);
  return NextResponse.json({ success: true });
}
