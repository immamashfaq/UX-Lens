import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, encryptSession } from "@/lib/auth";

/**
 * POST /api/auth/register
 * Creates a new user profile, hashes password, and issues an httpOnly session cookie.
 */
export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();
    
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required credentials." },
        { status: 400 }
      );
    }

    const emailNormalized = email.trim().toLowerCase();
    
    // Check if duplicate user account exists
    const existingUser = await prisma.user.findUnique({
      where: { email: emailNormalized },
    });
    
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email address already exists." },
        { status: 409 }
      );
    }
    
    const hashedPassword = hashPassword(password);
    const user = await prisma.user.create({
      data: {
        name: name || null,
        email: emailNormalized,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
      }
    });

    // Create session cookie expiring in 7 days
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    
    const sessionToken = encryptSession({
      userId: user.id,
      expiresAt: expiresAt.toISOString(),
    });

    const response = NextResponse.json(
      { user, message: "Account created successfully." },
      { status: 201 }
    );
    
    response.cookies.set({
      name: "uxlens_session",
      value: sessionToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: expiresAt,
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Register API Error:", error);
    return NextResponse.json(
      { error: "Failed to process user registration." },
      { status: 500 }
    );
  }
}
