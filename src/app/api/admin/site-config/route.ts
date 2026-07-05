import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";
import { auth } from "@/lib/auth";
import { invalidateSiteConfigCache } from "@/lib/data/cms";
import type { SiteConfig } from "@/types";

const CONFIG_PATH = path.join(process.cwd(), "src/lib/data/site-config.json");
const UNAUTHORIZED = NextResponse.json({ error: "Unauthorized" }, { status: 401 });

async function requireAuth() {
  const session = await auth();
  return session?.user ? session : null;
}

function readConfig(): SiteConfig {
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
  const updated = { ...current, ...body };
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(updated, null, 2), "utf-8");
  invalidateSiteConfigCache();
  return NextResponse.json(updated);
}
