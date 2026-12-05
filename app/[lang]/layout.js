import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { profil } from "@/data/profil";
import { LANGUES, estLangue, t } from "@/lib/langue";
import "../globals.css";

// Polices hébergées dans le projet (licence OFL) : pas d'appel à Google au chargement.
// Bricolage Grotesque : titres (axes graisse, chasse, taille optique).
const bricolage = localFont({
  src: "../fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

// Atkinson Hyperlegible Next : texte courant, dessinée pour la lisibilité.
const atkinson = localFont({
  src: [
    { path: "../fonts/AtkinsonHyperlegibleNext-Variable.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/AtkinsonHyperlegibleNext-Variable-Italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-atkinson",
  display: "swap",
});

// Sur Vercel, l'adresse de production est fournie automatiquement.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

// Texte de l'aperçu Google et du partage du lien.
const descriptions = {
  fr: "Développeur web full-stack à Toamasina, Madagascar. Applications web complètes, de la base de données à l'interface. Disponible en freelance et pour un premier poste.",
  en: "Full-stack web developer in Toamasina, Madagascar. Complete web applications, from the database to the interface. Available for freelance work and a first full-time role.",
};

// Une page par langue, générée à la construction du site : /fr et /en.
export function generateStaticParams() {
  return LANGUES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!estLangue(lang)) return {};
  const titre = `${profil.prenom} ${profil.nom}, ${t(profil.titre, lang).toLowerCase()}`;
  const description = descriptions[lang];

  return {
    metadataBase: new URL(siteUrl),
    title: titre,
    description,
    authors: [{ name: `${profil.prenom} ${profil.nom}` }],
    alternates: {
      canonical: `/${lang}`,
      languages: { fr: "/fr", en: "/en", "x-default": "/fr" },
    },
    openGraph: {
      title: titre,
      description,
      type: "profile",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
    },
    twitter: { card: "summary_large_image", title: titre, description },
  };
}

export const viewport = {
  themeColor: "#f3f6f4",
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!estLangue(lang)) notFound();

  return (
    <html lang={lang} className={`${bricolage.variable} ${atkinson.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
