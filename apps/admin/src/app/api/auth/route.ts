import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { password } = await req.json();

  if (password !== "123") {
    return NextResponse.json(
      { message: "Invalid password" },
      { status: 401 }
    );
  }

  const cookieStore = await cookies();

  cookieStore.set("auth_token", "admin", {
    path: "/",
    httpOnly: true,
  });

  return NextResponse.json({ message: "Login successful" });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");

  return NextResponse.json({ message: "Logged out" });
}