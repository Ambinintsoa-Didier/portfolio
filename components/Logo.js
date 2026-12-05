import { logos } from "@/lib/logos";

// Logo d'une technologie, dans sa couleur officielle.
// Décoratif : le nom est toujours écrit à côté, donc caché aux lecteurs d'écran.
export default function Logo({ nom, className = "size-5" }) {
  const icone = logos[nom];

  if (!icone) {
    // Pas de logo connu : pastille avec les initiales.
    return (
      <span
        aria-hidden="true"
        className={`${className} grid shrink-0 place-items-center rounded-[5px] bg-lagon text-[0.55em] font-bold text-brume`}
      >
        {nom.replace(/[^A-Za-z0-9#+]/g, "").slice(0, 2)}
      </span>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} shrink-0`} fill={`#${icone.hex}`}>
      <path d={icone.path} />
    </svg>
  );
}
