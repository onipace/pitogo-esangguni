import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { requireInsightsAccess } from "@/lib/insights/auth-guard";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const access = await requireInsightsAccess();
  if (!access.authorized) return access.response;

  try {
    const { id } = await params;
    const prisma = getPrisma();

    const session = await prisma.chatSession.findUnique({
      where: { id },
      include: {
        user: { select: { name: true, email: true } },
        messages: {
          orderBy: { createdAt: "asc" },
          select: { id: true, role: true, content: true, createdAt: true },
        },
      },
    });

    if (!session) {
      return NextResponse.json(
        { error: "Session not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: session.id,
      module: session.module,
      title: session.title,
      userName: session.user.name,
      userEmail: session.user.email,
      createdAt: session.createdAt.toISOString(),
      messages: session.messages.map((m) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        createdAt: m.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error("Insights session detail error:", error);
    return NextResponse.json(
      { error: "Failed to fetch session detail" },
      { status: 500 }
    );
  }
}
