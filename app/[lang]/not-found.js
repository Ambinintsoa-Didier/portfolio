import { lang } from "next/root-params";
import { interfaceTextes } from "@/data/interface";
import { estLangue, LANGUE_PAR_DEFAUT } from "@/lib/langue";

export default async function Introuvable() {
  const code = await lang();
  const langue = estLangue(code) ? code : LANGUE_PAR_DEFAUT;
  const textes = interfaceTextes[langue];

  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="titre chiffres text-8xl font-extrabold text-lagon-2">404</p>
        <p className="mt-4 text-lg">{textes.introuvable}</p>
        <a href={`/${langue}`} className="lien mt-6 inline-block font-bold">
          {textes.retourAccueil}
        </a>
      </div>
    </main>
  );
}
