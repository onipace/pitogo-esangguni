import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { requireInsightsAccess } from "@/lib/insights/auth-guard";
import { classifyMessages } from "@/lib/insights/topic-classifier";

export async function GET() {
  const access = await requireInsightsAccess();
  if (!access.authorized) return access.response;

  try {
    const prisma = getPrisma();

    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(startOfDay);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());

    // Parallel queries for stats
    const [
      totalSessions,
      totalMessages,
      ellaSessions,
      yalaSessions,
      sessionsToday,
      sessionsThisWeek,
      userMessages,
      topUsersRaw,
    ] = await Promise.all([
      prisma.chatSession.count(),
      prisma.chatMessage.count(),
      prisma.chatSession.count({ where: { module: "ella" } }),
      prisma.chatSession.count({ where: { module: "yala" } }),
      prisma.chatSession.count({ where: { createdAt: { gte: startOfDay } } }),
      prisma.chatSession.count({ where: { createdAt: { gte: startOfWeek } } }),
      // Get user messages for topic classification (limit to last 1000)
      prisma.chatMessage.findMany({
        where: { role: "user" },
        select: { content: true },
        orderBy: { createdAt: "desc" },
        take: 1000,
      }),
      // Top users by message count
      prisma.chatMessage.groupBy({
        by: ["chatSessionId"],
        where: { role: "user" },
        _count: { id: true },
      }),
    ]);

    // Topic classification
    const topTopics = classifyMessages(userMessages).slice(0, 5);

    // Compute top users: need to aggregate messages by user
    const sessionIds = topUsersRaw.map((r) => r.chatSessionId);
    const sessionsWithUsers = await prisma.chatSession.findMany({
      where: { id: { in: sessionIds } },
      select: {
        id: true,
        module: true,
        user: { select: { id: true, name: true } },
      },
    });

    // Build user aggregation map
    const userMap: Record<
      string,
      { name: string; messageCount: number; ellaCount: number; yalaCount: number }
    > = {};

    const sessionLookup = new Map(sessionsWithUsers.map((s) => [s.id, s]));

    for (const raw of topUsersRaw) {
      const session = sessionLookup.get(raw.chatSessionId);
      if (!session) continue;

      const userId = session.user.id;
      if (!userMap[userId]) {
        userMap[userId] = {
          name: session.user.name,
          messageCount: 0,
          ellaCount: 0,
          yalaCount: 0,
        };
      }

      userMap[userId].messageCount += raw._count.id;
      if (session.module === "ella") {
        userMap[userId].ellaCount += raw._count.id;
      } else {
        userMap[userId].yalaCount += raw._count.id;
      }
    }

    const topUsers = Object.entries(userMap)
      .map(([userId, data]) => ({ userId, ...data }))
      .sort((a, b) => b.messageCount - a.messageCount)
      .slice(0, 5);

    return NextResponse.json({
      totalSessions,
      totalMessages,
      sessionsByModule: { ella: ellaSessions, yala: yalaSessions },
      sessionsToday,
      sessionsThisWeek,
      topTopics,
      topUsers,
    });
  } catch (error) {
    console.error("Insights stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch insights stats" },
      { status: 500 }
    );
  }
}
