import { ImageResponse } from "next/og";
import { profil } from "@/data/profil";
import { t } from "@/lib/langue";

// Image affichée quand le lien du portfolio est partagé (LinkedIn, WhatsApp, e-mail...)
export const alt = "Didier Owan Ambinintsoa, full-stack web developer, Toamasina";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }) {
  const { lang } = await params;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f3f6f4",
          color: "#0f2e35",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#c3304a", marginBottom: 16 }}>Salama!</div>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{profil.prenom}</div>
          <div style={{ fontSize: 56, color: "#1d4a53", marginTop: 8 }}>{profil.nom}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ display: "flex", width: 220, height: 14, background: "#1d4a53", borderRadius: 7 }} />
          <div style={{ display: "flex", width: 120, height: 8, background: "#c3304a", borderRadius: 4 }} />
        </div>
        <div style={{ display: "flex", fontSize: 34, lineHeight: 1.3 }}>
          {`${t(profil.titre, lang === "en" ? "en" : "fr")} · Toamasina, Madagascar`}
        </div>
      </div>
    ),
    size
  );
}
