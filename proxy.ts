import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
    const { pathname, search } = req.nextUrl;
    const publicRoutes = ["/login", "/register", "/api/auth", "/favicon.ico", "/_next"];
    if (publicRoutes.some((path) => pathname.startsWith(path))) {
        return NextResponse.next();
    }

    const isSecure = req.headers.get("x-forwarded-proto") === "https";
    const token = await getToken({ req, secret: process.env.AUTH_SECRET, secureCookie: isSecure });
    if (token) return NextResponse.next();

    const codespace = process.env.CODESPACE_NAME;
    const baseUrl = codespace
        ? `https://${codespace}-3000.${process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`
        : req.nextUrl.origin;

    const loginUrl = new URL("/login", baseUrl);
    loginUrl.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(loginUrl);
}

const role = token.role

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};