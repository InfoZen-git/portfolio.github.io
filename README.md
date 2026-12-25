# Portfolio · Octave / InfoZen

Portfolio d'Octave, étudiant en BTS CIEL et technicien informatique en
alternance : parcours, compétences, projets, homelab et InfoZen.

En ligne : <https://infozen-git.github.io/portfolio.github.io/>

## Lancer le site

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production dans dist/
npm run preview  # prévisualise le build
```

React 19, Vite 8, Tailwind CSS 4 et Framer Motion. Aucun service externe n'est
appelé au chargement : polices et images sont dans le dépôt.

## Modifier le contenu

Les textes et les données vivent dans `src/data/`, un sujet par fichier :

| Fichier       | Contenu                                                        |
| ------------- | -------------------------------------------------------------- |
| `profile.js`  | Identité, navigation, parcours, compétences, réseaux, CV       |
| `projects.js` | Fiche Klyr (version, chiffres, liens) et les autres projets    |
| `homelab.js`  | Inventaire des machines et parcours de démonstration           |
| `content.js`  | Vidéos mises en avant, InfoZen, projet SaaS                    |

- **CV** : déposer le PDF dans `public/`, puis écrire son nom dans `cv`
  (`profile.js`). Le bouton de téléchargement apparaît tout seul.
- **Compétence** : la ranger dans un ou plusieurs contextes (`work`, `personal`,
  `training`, `learning`). Son logo s'affiche si son nom existe dans `src/components/ui/techIcons.js`.
- **Vidéo** : ajouter la miniature dans `src/assets/videos/` et l'entrée dans
  `videos`. La première est mise en avant.
- **Abonnés TikTok** : changer `followers` et `date` dans `tiktok` (`content.js`).
- **Homelab** : ne jamais publier d'adresse IP, de port ni de nom d'hôte.

## Build et référencement

`vite.config.js` contient deux petits plugins :

- `prerender` écrit la page déjà rendue dans `index.html`, lisible sans
  JavaScript et par les moteurs de recherche ;
- `seo` génère l'adresse canonique, les données structurées, `robots.txt` et
  `sitemap.xml`.

### robots.txt et sitemap

Le site est servi dans un sous-dossier (`/portfolio.github.io/`). Les moteurs ne
lisent `robots.txt` qu'à la racine du domaine : le nôtre est donc ignoré, et le
sitemap qu'il annonce n'est pas découvert tout seul. Rien n'est bloqué pour
autant. Il suffit de déclarer le sitemap à la main, après la mise en ligne :

1. Ouvrir [Google Search Console](https://search.google.com/search-console) et
   ajouter une propriété de type **Préfixe de l'URL** :
   `https://infozen-git.github.io/portfolio.github.io/`.
2. Choisir la validation par **fichier HTML**, déposer le fichier fourni par
   Google dans `public/`, publier, puis cliquer sur **Valider**. Garder ce
   fichier dans le dépôt, sinon la validation est perdue.
3. Dans **Sitemaps**, saisir `sitemap.xml` et envoyer.
4. Dans **Inspection de l'URL**, coller l'adresse du site et demander
   l'indexation.

Un dépôt nommé `infozen-git.github.io`, ou un domaine personnel, placerait le
site à la racine et lèverait cette limite.

`public/og.jpg`, l'image de partage, est une capture de l'accueil en 1200 × 630.

## Mise en ligne

`.github/workflows/deploy.yml` publie le site sur GitHub Pages à chaque push sur
`main`. Le chemin de base est déduit du nom du dépôt.

## Thème

Couleurs et polices sont dans le bloc `@theme` de `src/index.css`. Les surfaces
sont neutres et un seul accent, bleu acier, sert par petites touches.

## Crédits

Logos : simple-icons (CC0). Polices : Inter et Space Grotesk (SIL OFL 1.1).
