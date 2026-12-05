import { LANGUES } from "@/lib/langue";

// Bascule FR / EN : de simples liens, donc chaque langue a sa propre adresse (/fr, /en).
export default function ChoixLangue({ langue, textes }) {
  return (
    <nav aria-label={textes.choixLangue}>
      <ul className="flex rounded-full border border-ecume bg-white/70 p-0.5 text-[0.8rem] font-bold">
        {LANGUES.map((code) => {
          const active = code === langue;
          return (
            <li key={code}>
              <a
                href={`/${code}`}
                hrefLang={code}
                lang={code}
                aria-current={active ? "page" : undefined}
                title={textes.langues[code]}
                className={`block rounded-full px-2.5 py-1 uppercase transition-colors ${
                  active ? "bg-lagon text-brume" : "text-ardoise hover:text-lagon"
                }`}
              >
                {code}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
