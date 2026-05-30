import { NextResponse } from "next/server";

/**
 * POST /api/auth/logout
 * Clears the active session cookie by setting its expiration to the epoch.
 */
export async function POST() {
  try {
    const response = NextResponse.json(
      { message: "Logout completed successfully." },
      { status: 200 }
    );
    
    response.cookies.set({
      name: "uxlens_session",
      value: "",
      httpOnly: true,
      expires: new Date(0), // Expire cookie instantly
      path: "/",
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to process logout request." },
      { status: 500 }
    );
  }
}
