import { NextRequest, NextResponse } from "next/server";
import { getUserFromSession } from "@/lib/auth";

/**
 * GET /api/auth/me
 * Resolves the authenticated user metadata from request cookies.
 * Returns null if user is not logged in.
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    
    // Return null user if not found instead of throwing 401
    // to allow the client app to run guest operations smoothly.
    return NextResponse.json({ user }, { status: 200 });
  } catch (error: any) {
    console.error("Session verification error:", error);
    return NextResponse.json(
      { error: "Failed to evaluate session state." },
      { status: 500 }
    );
  }
}
