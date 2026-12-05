// Langues du site : /fr et /en. La première est la langue par défaut.
export const LANGUES = ["fr", "en"];
export const LANGUE_PAR_DEFAUT = "fr";

export const estLangue = (valeur) => LANGUES.includes(valeur);

// Typographie française automatique : évite les coupures de ligne disgracieuses
// (« 8 / h », « 1 / 366 », « ? » seul en début de ligne).
const INSECABLE = " ";
const FINE = " ";

function typoFr(texte) {
  return texte
    .replace(/(\d) (?=\d{3}\b)/g, `$1${FINE}`) // 1 366
    .replace(/ ([?!;])/g, `${FINE}$1`) // question ?
    .replace(/ :/g, `${INSECABLE}:`) // Le besoin :
    .replace(/(\d) (%|h\b|heures?|mois|ans|décembre|sur \d)/g, `$1${INSECABLE}$2`) // 91 %, 18 décembre
    .replace(/« /g, `«${INSECABLE}`)
    .replace(/ »/g, `${INSECABLE}»`);
}

/**
 * Renvoie le texte dans la bonne langue.
 * Accepte une chaîne simple (identique dans les deux langues) ou { fr: "…", en: "…" }.
 */
export function t(valeur, langue) {
  if (valeur == null || valeur === "") return valeur;
  const texte = typeof valeur === "string" || Array.isArray(valeur) ? valeur : (valeur[langue] ?? valeur.fr);
  if (typeof texte !== "string") return texte;
  const propre = texte.replace(/'/g, "’"); // apostrophe typographique
  return langue === "fr" ? typoFr(propre) : propre;
}
