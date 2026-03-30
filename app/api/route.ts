import { NextResponse } from "next/server";

// route: /api
export async function GET() {
  return NextResponse.json({ message: "Hello World" });
}

export async function POST(request: Request) {
  const { name } = await request.json();
  return NextResponse.json({ message: `Hello ${name}` });
}