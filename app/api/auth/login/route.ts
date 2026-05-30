import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPassword, encryptSession } from "@/lib/auth";

/**
 * POST /api/auth/login
 * Validates credentials, verifies hashed password match, and signs a secure cookie session.
 */
export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required credentials." },
        { status: 400 }
      );
    }

    const emailNormalized = email.trim().toLowerCase();
    
    // Find matching user in database
    const user = await prisma.user.findUnique({
      where: { email: emailNormalized },
    });

    if (!user || !verifyPassword(password, user.password)) {
      return NextResponse.json(
        { error: "Invalid email address or password configuration." },
        { status: 401 }
      );
    }

    // Prepare session cookie valid for 7 days
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    
    const sessionToken = encryptSession({
      userId: user.id,
      expiresAt: expiresAt.toISOString(),
    });

    const response = NextResponse.json(
      {
        user: { id: user.id, name: user.name, email: user.email },
        message: "Successfully logged in."
      },
      { status: 200 }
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
    console.error("Login API Error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during login." },
      { status: 500 }
    );
  }
}
