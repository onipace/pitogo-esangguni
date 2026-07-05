import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";
import { auth } from "@/lib/auth";
import { invalidatePublishConfigCache } from "@/lib/data/cms";
import type { OrdinancePublishConfig } from "@/types";

const CONFIG_PATH = path.join(process.cwd(), "src/lib/data/ordinance-publish-config.json");
const UNAUTHORIZED = NextResponse.json({ error: "Unauthorized" }, { status: 401 });

async function requireAuth() {
  const session = await auth();
  return session?.user ? session : null;
}

function readConfig(): OrdinancePublishConfig {
  return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf-8"));
}

export async function GET() {
  if (!(await requireAuth())) return UNAUTHORIZED;
  const config = readConfig();
  return NextResponse.json(config);
}

export async function PUT(request: NextRequest) {
  if (!(await requireAuth())) return UNAUTHORIZED;
  const body = await request.json();
  const current = readConfig();
  const updated: OrdinancePublishConfig = {
    defaultYearRange: body.defaultYearRange ?? current.defaultYearRange,
    excludedIds: body.excludedIds ?? current.excludedIds,
    includedIds: body.includedIds ?? current.includedIds,
  };
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(updated, null, 2), "utf-8");
  invalidatePublishConfigCache();
  return NextResponse.json(updated);
}
