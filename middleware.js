import { NextResponse } from "next/server";

const locales = ["en", "sv"];
const defaultLocale = "sv";

function getLocale(request) {
  // Simple locale detection based on accept-language header
  // For production, you might want to use a library like @formatjs/intl-localematcher
  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    if (acceptLanguage.includes("en")) return "en";
    if (acceptLanguage.includes("sv")) return "sv";
  }
  return defaultLocale;
}

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Exclude static files, API routes, Next.js internal files
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|ico)$/i)
  ) {
    return NextResponse.next();
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return NextResponse.next();

  // Redirect if there is no locale
  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
