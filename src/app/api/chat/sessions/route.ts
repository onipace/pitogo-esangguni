import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";

// GET /api/chat/sessions - List user's chat sessions
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const chatModule = searchParams.get("module");

    if (!userId) {
      return NextResponse.json({ error: "userId required" }, { status: 400 });
    }

    const sessions = await getPrisma().chatSession.findMany({
      where: {
        userId,
        ...(chatModule ? { module: chatModule as "ella" | "yala" } : {}),
      },
      orderBy: { updatedAt: "desc" },
      take: 50,
      include: {
        messages: {
          take: 1,
          orderBy: { createdAt: "asc" },
          select: { content: true },
        },
      },
    });

    return NextResponse.json(sessions);
  } catch (error) {
    console.error("List sessions error:", error);
    return NextResponse.json(
      { error: "Failed to list sessions" },
      { status: 500 }
    );
  }
}

// POST /api/chat/sessions - Create new chat session
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, module, title } = body;

    if (!userId || !module) {
      return NextResponse.json(
        { error: "userId and module required" },
        { status: 400 }
      );
    }

    const session = await getPrisma().chatSession.create({
      data: {
        userId,
        module,
        title: title || "New conversation",
      },
    });

    return NextResponse.json(session);
  } catch (error) {
    console.error("Create session error:", error);
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}
