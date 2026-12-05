# Portfolio de Didier Owan Ambinintsoa

Site personnel de développeur web full-stack, basé à Toamasina (Madagascar).
Construit avec **Next.js 16** (App Router, JavaScript) et **Tailwind CSS 4**.

## Lancer le projet sur ton ordinateur

Prérequis : Node.js (version LTS) et Git.

```bash
npm install        # installe les dépendances (une seule fois)
npm run dev        # lance le site sur http://localhost:3000
```

Avant de publier, vérifie que tout compile :

```bash
npm run lint       # vérifie le code
npm run build      # construit la version de production
```

## Deux langues

Le site existe en français (`/fr`) et en anglais (`/en`), avec la bascule FR / EN en haut à droite.
En arrivant sur `/`, le visiteur est envoyé vers la langue de son navigateur (`proxy.js`).
Chaque texte de `data/profil.js` s'écrit en double : `{ fr: "…", en: "…" }`.

## Où modifier quoi

| Je veux changer…                                  | Fichier                         |
| ------------------------------------------------- | ------------------------------- |
| Mes textes, projets, parcours, liens              | `data/profil.js`                |
| Les menus, boutons et titres de section           | `data/interface.js`             |
| Ajouter le logo d'une nouvelle compétence         | `lib/logos.js`                  |
| Ma photo                                          | `public/images/didier-owan.jpg` |
| Les captures d'écran des projets                  | `public/images/`                |
| Les couleurs, les polices et les animations       | `app/globals.css`               |
| Le titre de l'onglet et l'aperçu Google           | `app/[lang]/layout.js`          |
| L'image affichée quand on partage le lien         | `app/[lang]/opengraph-image.js` |

Les touches personnelles sont repérées par `✏️ TOUCHE PERSO` dans `data/profil.js`.

## À compléter avant d'envoyer le lien à un recruteur

- [ ] `linkedin` : l'adresse de ton profil LinkedIn
- [ ] `cv` : ton CV en PDF (mets le fichier dans `public/`, par exemple `public/cv-didier-owan.pdf`)
- [ ] `demo` d'Escale et de Sceau, si tu les mets en ligne

Un lien vide n'est pas affiché : le site reste propre tant que tu n'as pas complété.

## Mettre en ligne sur Vercel

1. Pousse le projet sur GitHub (dépôt `portfolio`).
2. Va sur [vercel.com](https://vercel.com), connecte-toi avec GitHub.
3. Clique sur **Add New… > Project**, choisis le dépôt `portfolio`, puis **Deploy**.
4. À chaque `git push`, Vercel remet le site à jour tout seul.

## Choix techniques

- **Deux langues sans bibliothèque** : une page par langue générée à la construction (`app/[lang]/`),
  balises `hreflang` pour Google, redirection selon la langue du navigateur.
- **Logos des technologies** : bibliothèque [Simple Icons](https://simpleicons.org), couleurs officielles.
- **Polices hébergées dans le projet** (`app/fonts/`, licence OFL) : Bricolage Grotesque pour
  les titres, Atkinson Hyperlegible Next pour le texte. Aucun appel à Google Fonts.
- **Typographie française automatique** (`lib/langue.js`) : espaces insécables avant `:` et `?`,
  dans les nombres et apostrophes typographiques.
- **Animations légères** : apparition au chargement et au défilement (CSS uniquement, sans
  JavaScript), coupées si l'utilisateur réduit les mouvements dans son système.
- **Accessibilité** : lien « Aller au contenu », focus visible au clavier, textes alternatifs, contrastes vérifiés.
- **Référencement** : métadonnées par langue, image de partage générée, données structurées `Person`.
