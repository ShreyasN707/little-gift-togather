import { NextResponse } from "next/server";
import { getLetter, isValidShortId } from "@/lib/letterStore";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!isValidShortId(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const raw = await getLetter(id);
  if (!raw) {
    return NextResponse.json({ error: "Letter not found" }, { status: 404 });
  }

  return new NextResponse(raw, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
