// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // 🔑 Replace with your real authentication check (cookie, token, session, etc.)
  const isAuthenticated = false; 

  const { pathname } = req.nextUrl;

  // If user hits `/` → redirect based on auth state
  if (pathname === "/") {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL("/auth", req.url));
    } else {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }
  return NextResponse.next();
}
