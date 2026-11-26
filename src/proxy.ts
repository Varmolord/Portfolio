import { NextResponse, type NextRequest } from "next/server";

// "/" → /cs for Czech or Slovak browsers, /en for everyone else.
export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const first = accept.split(",")[0]?.trim() ?? "";
  const lang = /^(cs|sk)\b/.test(first) ? "cs" : "en";
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/"] };
