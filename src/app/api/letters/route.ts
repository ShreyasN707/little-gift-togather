import { NextResponse } from "next/server";
import { saveLetter } from "@/lib/letterStore";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || !body.name) {
      return NextResponse.json(
        { error: "Invalid letter payload" },
        { status: 400 }
      );
    }

    const id = await saveLetter(body);
    return NextResponse.json({ id, url: `/to/${id}` }, { status: 201 });
  } catch (error) {
    console.error("Failed to save letter:", error);
    return NextResponse.json(
      { error: "Failed to create short link" },
      { status: 500 }
    );
  }
}
