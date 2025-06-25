import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

let profile = {
  name: "John Doe",
  bio: "Full Stack Developer",
  email: "john@example.com",
  phone: "+91-9876543210",
  location: "India",
};

export async function GET() {
  return NextResponse.json(profile);
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    profile = { ...profile, ...body };
    return NextResponse.json(profile);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
