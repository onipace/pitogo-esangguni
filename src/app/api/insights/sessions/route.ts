import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { requireInsightsAccess } from "@/lib/insights/auth-guard";
import { Prisma } from "@prisma/client";

export async function GET(request: Request) {
  const access = await requireInsightsAccess();
  if (!access.authorized) return access.response;

  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "20")));
    const chatModule = searchParams.get("module") as "ella" | "yala" | null;
    const search = searchParams.get("search") || "";
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");

    const prisma = getPrisma();

    // Build where clause
    const where: Prisma.ChatSessionWhereInput = {};

    if (chatModule) {
      where.module = chatModule;
    }

    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) {
        where.createdAt.gte = new Date(dateFrom);
      }
      if (dateTo) {
        const end = new Date(dateTo);
        end.setDate(end.getDate() + 1);
        where.createdAt.lte = end;
      }
    }

    if (search.trim()) {
      where.messages = {
        some: {
          content: { contains: search.trim(), mode: "insensitive" },
        },
      };
    }

    const [sessions, total] = await Promise.all([
      prisma.chatSession.findMany({
        where,
        orderBy: { updatedAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          user: { select: { name: true, email: true } },
          _count: { select: { messages: true } },
        },
      }),
      prisma.chatSession.count({ where }),
    ]);

    const formattedSessions = sessions.map((s) => ({
      id: s.id,
      userName: s.user.name,
      userEmail: s.user.email,
      module: s.module,
      title: s.title,
      messageCount: s._count.messages,
      lastActivity: s.updatedAt.toISOString(),
    }));

    return NextResponse.json({
      sessions: formattedSessions,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Insights sessions error:", error);
    return NextResponse.json(
      { error: "Failed to fetch sessions" },
      { status: 500 }
    );
  }
}
