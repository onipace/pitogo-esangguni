import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";

// GET /api/obra/drafts/[id] - Get specific draft
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const draft = await getPrisma().ordinanceDraft.findUnique({
      where: { id },
    });

    if (!draft) {
      return NextResponse.json({ error: "Draft not found" }, { status: 404 });
    }

    return NextResponse.json(draft);
  } catch (error) {
    console.error("Get draft error:", error);
    return NextResponse.json(
      { error: "Failed to get draft" },
      { status: 500 }
    );
  }
}

// PUT /api/obra/drafts/[id] - Update draft
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const draft = await getPrisma().ordinanceDraft.update({
      where: { id },
      data: {
        ...(body.title && { title: body.title }),
        ...(body.content && { content: body.content }),
        ...(body.status && { status: body.status }),
        ...(body.complianceScore !== undefined && {
          complianceScore: body.complianceScore,
        }),
        ...(body.reviewResultJson && {
          reviewResultJson: body.reviewResultJson,
        }),
      },
    });

    return NextResponse.json(draft);
  } catch (error) {
    console.error("Update draft error:", error);
    return NextResponse.json(
      { error: "Failed to update draft" },
      { status: 500 }
    );
  }
}

// DELETE /api/obra/drafts/[id] - Delete draft
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await getPrisma().ordinanceDraft.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete draft error:", error);
    return NextResponse.json(
      { error: "Failed to delete draft" },
      { status: 500 }
    );
  }
}
