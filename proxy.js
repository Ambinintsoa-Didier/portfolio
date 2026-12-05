import { NextResponse } from "next/server";

// Quand on arrive sur le site sans langue dans l'adresse (ex. « / »),
// on envoie vers /en si le navigateur préfère l'anglais au français, sinon vers /fr.
const LANGUES = ["fr", "en"];

function languePreferee(request) {
  const entete = request.headers.get("accept-language") ?? "";
  for (const morceau of entete.split(",")) {
    const code = morceau.split(";")[0].trim().slice(0, 2).toLowerCase();
    if (LANGUES.includes(code)) return code;
  }
  return "fr";
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const aUneLangue = LANGUES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (aUneLangue) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${languePreferee(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Ignore les fichiers internes de Next.js et tout ce qui a une extension (images, icône, CV…).
  matcher: ["/((?!_next|.*\..*).*)"],
};
