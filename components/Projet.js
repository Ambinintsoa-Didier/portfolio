import Image from "next/image";
import Logo from "@/components/Logo";
import { t } from "@/lib/langue";

// Capture d'écran dans un cadre de navigateur discret.
function Capture({ image, langue, sizes, priority = false, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-ecume bg-white shadow-[0_18px_50px_-20px_rgb(15_46_53/0.35)] ${className}`}>
      <div aria-hidden="true" className="flex gap-1.5 border-b border-ecume/70 bg-brume px-3 py-2">
        <span className="size-2 rounded-full bg-ecume" />
        <span className="size-2 rounded-full bg-ecume" />
        <span className="size-2 rounded-full bg-ecume" />
      </div>
      <Image
        src={image.src}
        alt={t(image.alt, langue)}
        width={image.largeur}
        height={image.hauteur}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}

function LienExterne({ href, children }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-1.5 font-bold decoration-litchi decoration-2 underline-offset-[5px] hover:underline"
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        ↗
      </span>
    </a>
  );
}

export default function Projet({ projet, numero, langue, textes }) {
  const titreId = `projet-${projet.id}`;
  const [principale, secondaire] = projet.images;
  const portrait = secondaire && secondaire.hauteur > secondaire.largeur;

  return (
    <article aria-labelledby={titreId} className="reveler grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Texte */}
      <div className="lg:col-span-5">
        <p className="chiffres flex items-center gap-3 text-sm font-bold text-ardoise">
          <span className="text-litchi">{numero}</span>
          <span aria-hidden="true" className="h-px w-8 bg-ecume" />
          {projet.annee}
        </p>

        <h3 id={titreId} className="titre mt-4 text-4xl font-extrabold md:text-5xl">
          {projet.nom}
          <span className="mt-2 block text-xl font-medium tracking-normal text-lagon-2 md:text-2xl">
            {t(projet.sousTitre, langue)}
          </span>
        </h3>

        <p className="mt-6 text-[1.08rem] leading-relaxed">{t(projet.resume, langue)}</p>

        <ul className="mt-6 space-y-3 text-[0.98rem] leading-relaxed text-ardoise">
          {projet.points.map((point) => (
            <li key={point.fr} className="relative pl-5">
              <span aria-hidden="true" className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-lagon-2" />
              {t(point, langue)}
            </li>
          ))}
        </ul>

        {projet.resultat && (
          <p className="mt-6 border-l-[3px] border-litchi pl-4 text-[0.98rem] leading-relaxed">
            <span className="sr-only">{textes.resultat} : </span>
            {t(projet.resultat, langue)}
          </p>
        )}

        <dl className="mt-7 space-y-4 text-[0.92rem]">
          <div>
            <dt className="font-bold">{textes.contexte}</dt>
            <dd className="mt-0.5 text-ardoise">{t(projet.contexte, langue)}</dd>
          </div>
          <div>
            <dt className="font-bold">{textes.stack}</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {projet.outils.map((outil) => (
                  <li
                    key={outil}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ecume bg-white px-2.5 py-1 text-[0.85rem]"
                  >
                    <Logo nom={outil} className="size-3.5" />
                    {outil}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        {(projet.depot || projet.demo) && (
          <p className="mt-7 flex flex-wrap gap-6">
            <LienExterne href={projet.demo}>{textes.voirDemo}</LienExterne>
            <LienExterne href={projet.depot}>{textes.lireCode}</LienExterne>
          </p>
        )}

        {projet.demo && projet.compteDemo && (
          <div className="mt-4 rounded-xl border border-ecume bg-white px-4 py-3 text-[0.88rem] leading-relaxed">
            <p>
              <span className="font-bold">{t(textes.compteDemo, langue)}</span>{" "}
              <code className="rounded bg-brume px-1.5 py-0.5">{projet.compteDemo.email}</code>
              {" · "}
              {textes.motDePasse}{" "}
              <code className="rounded bg-brume px-1.5 py-0.5">{projet.compteDemo.motDePasse}</code>
            </p>
            <p className="mt-1 text-ardoise">{t(textes.reveil, langue)}</p>
          </div>
        )}
      </div>

      {/* Captures : la principale, et la seconde qui la chevauche sur grand écran */}
      {principale && (
        <div className="relative self-start lg:col-span-7 lg:mt-10">
          <Capture
            image={principale}
            langue={langue}
            sizes="(min-width: 1152px) 620px, (min-width: 1024px) 55vw, 100vw"
            priority={numero === "01"}
          />
          {secondaire && (
            <Capture
              image={secondaire}
              langue={langue}
              sizes="(min-width: 1024px) 260px, 0px"
              className={`absolute -bottom-10 hidden md:block ${portrait ? "-right-4 w-[30%]" : "-left-6 w-[48%]"}`}
            />
          )}
        </div>
      )}
    </article>
  );
}
