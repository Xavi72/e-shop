import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Supported locales - make sure these match your Next.js i18n configuration
export const locales = ['en', 'es', 'cat', 'fr'] as const;
export const defaultLocale = 'en';




export async function proxy(request: NextRequest) {

  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl;
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect if there is no locale
  /* const locale = getLocale(request);
  Request.nextUrl.pathname = `/${locale}${pathname}`; */
  // Check if the pathname is unknown
 /*  if ((request.nextUrl.pathname = "/signup-confirm")) {
    return NextResponse.next();
  }
  if ((request.nextUrl.pathname = "/reset-password")) {
    return NextResponse.next();
  } */
  if (
    !pathnameHasLocale &&
    !locales.some((locale) => pathname.startsWith(`/${locale}`))
  ) {
    request.nextUrl.pathname = "/cat";
    return NextResponse.redirect(request.nextUrl);
  }
  // e.g. incoming request is /products
  // The new URL is now /en-US/products
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    "/((?!_next).*)",

    // Optional: only run on root (/) URL
    // '/'
  ],
};