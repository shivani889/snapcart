import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
    const { pathname, search } = req.nextUrl;

    // 1. Public routes: accessible without login
    const publicRoutes = ["/login", "/register", "/api/auth", "/favicon.ico", "/_next"];
    if (publicRoutes.some((path) => pathname.startsWith(path))) {
        return NextResponse.next();
    }

    // 2. Build the correct base URL (Codespace, localhost or production)
    const codespace = process.env.CODESPACE_NAME;
    const baseUrl = codespace
        ? `https://${codespace}-3000.${process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`
        : req.nextUrl.origin;

    // 3. Get the session token
    const isSecure = req.headers.get("x-forwarded-proto") === "https";
    const token = await getToken({ req, secret: process.env.AUTH_SECRET, secureCookie: isSecure });

    // 4. Not logged in: redirect to the login page
    if (!token) {
        const loginUrl = new URL("/login", baseUrl);
        loginUrl.searchParams.set("callbackUrl", pathname + search);
        return NextResponse.redirect(loginUrl);
    }

      // 5. Role checks
    const role = token.role;

    // Only users can access /user routes
    if (pathname.startsWith("/user") && role !== "user") {
        return NextResponse.redirect(new URL("/unauthorized", baseUrl));
    }

    // Only delivery boys can access /delivery routes
    if (pathname.startsWith("/delivery") && role !== "deliveryBoy") {
        return NextResponse.redirect(new URL("/unauthorized", baseUrl));
    }

    // Only admins can access /admin routes
    if (pathname.startsWith("/admin") && role !== "admin") {
        return NextResponse.redirect(new URL("/unauthorized", baseUrl));
    }

    // 6. All checks passed: allow the request
    return NextResponse.next();
}

export const config = {
    // Run on all routes except API routes, Next.js assets and static files
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};