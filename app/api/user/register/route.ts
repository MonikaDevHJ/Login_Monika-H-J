import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/prisma/prisma";
import bcrypt from "bcryptjs";
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json({ message: "Username and password required" }, { status: 400 });
    }

    // Check if user exists
const existingUser = await prisma.user.findFirst({ where: { username } });
    if (existingUser) {
      return NextResponse.json({ message: "Username already exists" }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { username, password: hashedPassword },
    });

    return NextResponse.json({ message: "User registered successfully", userId: user.id }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
