import { NextRequest, NextResponse } from "next/server";
import { parse } from "cookie";

const PRIVATE_ROUTES = ["/profile", "/notes"];
const AUTH_ROUTES = ["/sign-in", "/sign-up"];

function isMatchedRoute(pathname: string, routes: string[]) {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

function getCookiesFromResponse(setCookieHeader: string | null) {
  if (!setCookieHeader) {
    return {};
  }

  const parsedCookies: Record<string, string> = {};
  const cookieParts = setCookieHeader.split(/,(?=\s*\w+=)/);

  for (const part of cookieParts) {
    const parsed = parse(part);
    Object.assign(parsedCookies, parsed);
  }

  return parsedCookies;
}

async function refreshSession(request: NextRequest) {
  try {
    const response = await fetch(new URL("/api/auth/session", request.url), {
      method: "GET",
      headers: {
        Cookie: request.headers.get("cookie") ?? "",
      },
      cache: "no-store",
    });

    const setCookieHeader = response.headers.get("set-cookie");

    if (!response.ok) {
      return {
        success: false,
        cookies: getCookiesFromResponse(setCookieHeader),
      };
    }

    const data = (await response.json()) as { success?: boolean };

    return {
      success: Boolean(data.success),
      cookies: getCookiesFromResponse(setCookieHeader),
    };
  } catch {
    return {
      success: false,
      cookies: {},
    };
  }
}

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPrivateRoute = isMatchedRoute(pathname, PRIVATE_ROUTES);
  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  if (!isPrivateRoute && !isAuthRoute) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  let isAuthenticated = Boolean(accessToken);
  let refreshedCookies: Record<string, string> = {};

  if (!accessToken && refreshToken) {
    const refreshedSession = await refreshSession(request);
    isAuthenticated = refreshedSession.success;
    refreshedCookies = refreshedSession.cookies;
  }

  if (isPrivateRoute && !isAuthenticated) {
    const response = NextResponse.redirect(new URL("/sign-in", request.url));

    if (refreshedCookies.accessToken) {
      response.cookies.set("accessToken", refreshedCookies.accessToken);
    }

    if (refreshedCookies.refreshToken) {
      response.cookies.set("refreshToken", refreshedCookies.refreshToken);
    }

    return response;
  }

  if (isAuthRoute && isAuthenticated) {
    const response = NextResponse.redirect(new URL("/", request.url));

    if (refreshedCookies.accessToken) {
      response.cookies.set("accessToken", refreshedCookies.accessToken);
    }

    if (refreshedCookies.refreshToken) {
      response.cookies.set("refreshToken", refreshedCookies.refreshToken);
    }

    return response;
  }

  const response = NextResponse.next();

  if (refreshedCookies.accessToken) {
    response.cookies.set("accessToken", refreshedCookies.accessToken);
  }

  if (refreshedCookies.refreshToken) {
    response.cookies.set("refreshToken", refreshedCookies.refreshToken);
  }

  return response;
}

export const config = {
  matcher: ["/profile/:path*", "/notes/:path*", "/sign-in", "/sign-up"],
};
