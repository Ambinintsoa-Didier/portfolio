import Image from "next/image";
import { notFound } from "next/navigation";
import Projet from "@/components/Projet";
import CopierEmail from "@/components/CopierEmail";
import ChoixLangue from "@/components/ChoixLangue";
import Logo from "@/components/Logo";
import { estLangue, t } from "@/lib/langue";
import { interfaceTextes } from "@/data/interface";
import { profil, projets, competences, aussi, parcours } from "@/data/profil";

const conteneur = "mx-auto w-full max-w-6xl px-5 md:px-8";

function Entete({ langue, textes }) {
  const navigation = ["projets", "competences", "parcours", "contact"];
  return (
    <header className="sticky top-0 z-30 border-b border-transparent bg-brume/85 backdrop-blur-md supports-[backdrop-filter]:bg-brume/70">
      <div className={`${conteneur} flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3 lg:py-4`}>
        <a href="#haut" className="titre flex items-center gap-2 text-lg font-bold">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-lagon text-sm text-brume">
            DO
          </span>
          Didier Owan
        </a>
        <div className="lg:order-last">
          <ChoixLangue langue={langue} textes={textes} />
        </div>
        <nav aria-label={textes.navigation} className="order-3 w-full lg:order-none lg:ml-auto lg:w-auto">
          <ul className="flex flex-wrap justify-between gap-x-2 text-[0.9rem] font-bold sm:-mx-2 sm:justify-start sm:gap-x-0 sm:text-[0.95rem] lg:mx-0 lg:gap-1">
            {navigation.map((cle) => (
              <li key={cle}>
                <a href={`#${cle}`} className="inline-flex min-h-11 items-center decoration-litchi sm:px-2 decoration-2 underline-offset-[6px] hover:underline">
                  {textes.menu[cle]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Ouverture({ langue, textes }) {
  return (
    <section id="haut" aria-labelledby="nom" className={`${conteneur} pt-10 pb-20 md:pt-16 md:pb-28`}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8">
        <Image
          src={profil.photo}
          alt={`${textes.portrait} ${profil.prenom} ${profil.nom}`}
          width={300}
          height={300}
          priority
          className="apparaitre size-24 shrink-0 rounded-full object-cover ring-4 ring-ecume md:size-32"
        />
        <div>
          {/* Touche perso : « bonjour » en malgache */}
          <p className="apparaitre mb-3 flex items-baseline gap-2" style={{ animationDelay: "80ms" }}>
            <span className="titre text-xl font-bold text-litchi">{t(profil.salutation, langue)}</span>
            <span className="text-sm text-ardoise">({t(profil.salutationSens, langue)})</span>
          </p>
          <h1 id="nom" className="titre apparaitre" style={{ animationDelay: "140ms" }}>
            <span className="titre-etroit block text-[clamp(3.6rem,12vw,9.5rem)] leading-[0.86] font-extrabold">
              {profil.prenom}
            </span>
            <span className="mt-2 block text-[clamp(1.6rem,4.4vw,3.2rem)] font-light tracking-tight text-lagon-2">
              {profil.nom}
            </span>
          </h1>
        </div>
      </div>

      <div className="apparaitre mt-10 grid gap-8 md:mt-14 lg:grid-cols-12" style={{ animationDelay: "220ms" }}>
        <div className="lg:col-span-8">
          <p className="titre text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.15] font-semibold text-balance">
            {t(profil.accroche, langue)}
          </p>
          <p className="mt-6 max-w-[64ch] text-[1.1rem] leading-relaxed">{t(profil.presentation, langue)}</p>
        </div>
        <div className="flex flex-col justify-end gap-5 lg:col-span-4">
          <p className="flex items-start gap-3 text-[0.98rem] leading-snug">
            <span aria-hidden="true" className="relative mt-1.5 flex size-2.5 shrink-0">
              <span className="pulsation absolute inset-0 rounded-full bg-ravinala" />
              <span className="relative size-2.5 rounded-full bg-ravinala" />
            </span>
            <span>
              <strong>{t(profil.titre, langue)}.</strong> {t(profil.disponibilite, langue)}
            </span>
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profil.email}`}
              className="rounded-full bg-lagon px-6 py-3 font-bold text-brume transition-colors hover:bg-litchi"
            >
              {t(textes.ecrire, langue)}
            </a>
            <a
              href="#projets"
              className="rounded-full border-2 border-lagon px-6 py-[10px] font-bold transition-colors hover:bg-lagon hover:text-brume"
            >
              {textes.voirProjets}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TitreSection({ id, titre, intro }) {
  return (
    <div className="max-w-[60ch]">
      <h2 id={id} className="titre text-5xl font-extrabold md:text-6xl">
        {titre}
      </h2>
      {intro && <p className="mt-4 text-[1.1rem] leading-relaxed text-ardoise">{intro}</p>}
    </div>
  );
}

function Projets({ langue, textes }) {
  return (
    <section id="projets" aria-labelledby="titre-projets" className="bg-white/60 py-20 md:py-28">
      <div className={conteneur}>
        <TitreSection id="titre-projets" titre={textes.projets} intro={t(profil.filRouge, langue)} />
        <div className="mt-16 space-y-28 md:mt-20 md:space-y-36">
          {projets.map((p, i) => (
            <Projet
              key={p.id}
              projet={p}
              numero={String(i + 1).padStart(2, "0")}
              langue={langue}
              textes={textes}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Competences({ langue, textes }) {
  return (
    <section id="competences" aria-labelledby="titre-competences" className={`${conteneur} py-20 md:py-28`}>
      <TitreSection id="titre-competences" titre={textes.competences} intro={t(textes.competencesIntro, langue)} />

      <div className="mt-14 divide-y divide-ecume border-y border-ecume">
        {competences.map((g) => (
          <div key={g.groupe.fr} className="reveler grid gap-4 py-7 md:grid-cols-12 md:gap-8">
            <h3 className="titre text-xl font-bold md:col-span-3 md:pt-2">{t(g.groupe, langue)}</h3>
            <ul className="flex flex-wrap gap-2.5 md:col-span-9">
              {g.items.map((nom) => (
                <li
                  key={nom}
                  className="flex items-center gap-2.5 rounded-xl border border-ecume bg-white px-3.5 py-2.5 text-[0.95rem] font-bold shadow-[0_1px_0_var(--color-ecume)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Logo nom={nom} className="size-5" />
                  {nom}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 text-ardoise">{t(aussi, langue)}</p>
    </section>
  );
}

function Parcours({ langue, textes }) {
  return (
    <section id="parcours" aria-labelledby="titre-parcours" className="border-t border-ecume bg-white/60 py-20 md:py-28">
      <div className={`${conteneur} grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <TitreSection id="titre-parcours" titre={textes.parcours} intro={t(textes.parcoursIntro, langue)} />
        </div>
        <ol className="relative lg:col-span-8">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-ecume" />
          {parcours.map((etape) => (
            <li key={etape.periode + t(etape.titre, "fr")} className="reveler relative pb-10 pl-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-[0.35rem] left-0 size-4 rounded-full border-[3px] border-lagon bg-brume"
              />
              <p className="chiffres text-[0.95rem] font-bold text-ardoise">{etape.periode}</p>
              <h3 className="titre mt-1 text-2xl font-bold">{t(etape.titre, langue)}</h3>
              <p className="mt-1">{t(etape.lieu, langue)}</p>
              {etape.detail && <p className="mt-1 text-ardoise">{t(etape.detail, langue)}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact({ langue, textes }) {
  const liens = [
    { href: profil.github, label: "GitHub" },
    { href: profil.linkedin, label: "LinkedIn" },
    { href: profil.cv, label: textes.cv },
  ].filter((l) => l.href);

  return (
    <section id="contact" aria-labelledby="titre-contact" className="bg-lagon py-20 text-brume md:py-28">
      <div className={conteneur}>
        <h2 id="titre-contact" className="titre max-w-[18ch] text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold text-balance">
          {t(textes.contactTitre, langue)}
        </h2>
        <p className="mt-5 max-w-[56ch] text-[1.1rem] leading-relaxed text-brume/80">{t(textes.contactTexte, langue)}</p>

        <a
          href={`mailto:${profil.email}`}
          className="titre mt-10 inline-block text-[clamp(1.7rem,5.4vw,3.6rem)] font-bold break-all text-litchi-clair decoration-2 underline-offset-8 hover:underline"
        >
          {profil.email}
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <CopierEmail email={profil.email} libelle={t(textes.copier, langue)} libelleCopie={textes.copie} />
          <a href={`tel:${profil.telephone.replaceAll(" ", "")}`} className="chiffres lien font-bold">
            {profil.telephone}
          </a>
          {liens.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="lien font-bold">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function Page({ params }) {
  const { lang: langue } = await params;
  if (!estLangue(langue)) notFound();
  const textes = interfaceTextes[langue];

  // Données structurées : aident Google à comprendre qui tu es.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${profil.prenom} ${profil.nom}`,
    jobTitle: t(profil.titre, langue),
    email: `mailto:${profil.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Toamasina", addressCountry: "MG" },
    alumniOf: "École Nationale d'Informatique, Université de Fianarantsoa",
    knowsAbout: competences.flatMap((g) => g.items),
    sameAs: [profil.github, profil.linkedin].filter(Boolean),
  };

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-lagon focus:px-4 focus:py-2 focus:text-brume"
      >
        {textes.allerAuContenu}
      </a>
      <Entete langue={langue} textes={textes} />
      <main id="contenu">
        <Ouverture langue={langue} textes={textes} />
        <Projets langue={langue} textes={textes} />
        <Competences langue={langue} textes={textes} />
        <Parcours langue={langue} textes={textes} />
        <Contact langue={langue} textes={textes} />
      </main>
      <footer className="bg-lagon text-brume/70">
        <div className={`${conteneur} flex flex-wrap justify-between gap-3 border-t border-brume/15 py-8 text-sm`}>
          <p>© {profil.prenom} {profil.nom}</p>
          <p>{textes.pied}</p>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
