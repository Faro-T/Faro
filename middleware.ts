import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"
import createMiddleware from "next-intl/middleware"
import { NextResponse } from "next/server"
import type { NextRequest, NextFetchEvent } from "next/server"
import { routing } from "./src/i18n/routing"

const isProtectedRoute = createRouteMatcher(["/app(.*)"])

const intlMiddleware = createMiddleware(routing)

const clerkHandler = clerkMiddleware(async (auth, request) => {
  if (isProtectedRoute(request)) await auth.protect()
})

export default async function middleware(
  request: NextRequest,
  event: NextFetchEvent,
) {
  // Run next-intl middleware first for locale detection
  const intlResponse = intlMiddleware(request)
  if (intlResponse) return intlResponse

  // Then Clerk auth
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return NextResponse.next()
  }
  return clerkHandler(request, event)
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
}
