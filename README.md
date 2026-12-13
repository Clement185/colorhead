# ColorHead

Site de présentation de **ColorHead**, un jeu de plateforme 2D réalisé par le studio Tempest (projet de groupe HEH Mons, décembre 2026).

Mauvéine, une goutte du premier colorant de synthèse (William Perkin, 1856), a été oubliée au fond d'une étagère. Elle traverse le salon de coiffure pour colorer la tête de Manuel D. Les tubes de boue noire font monter sa jauge de pigmentation : à 70 %, elle peut battre la Fiole de décolorant.

- Site en ligne : https://colorhead.netlify.app
- Jeu : export HTML5 GDevelop (reskin de la démo *Not a Vania*), dans `jeu/`

## L'équipe

| Rôle | Membres |
|---|---|
| Game design | Guylian Dieu, Axel Wattiez |
| Graphisme 2D | Mahault Manouvrier, Valentine Vander Elst |
| 3D (diorama) | Resul Aydin |
| Web (design et développement) | Clément Durand |

## Structure

```
index.html          Accueil en une page (concept, personnages, jeu, boutique, équipe)
histoire.html       Frise de l'histoire de la mauvéine
personnages.html    Sélection de personnage complète
boutique.html       Diorama, objets dérivés, coulisses
jeu/                Export HTML5 GDevelop (affiché en iframe sur l'accueil)
data/personnages.json  Données et poses des personnages
css/style.css       Feuille de style unique
js/main.js          Menu mobile, dégradé au scroll, tube de pigmentation
js/personnages.js   Sélection de personnage
assets/img/         Logo, images d'archives, poses des personnages (WebP)
_headers            En-tête X-Robots-Tag (noindex) pour Netlify
robots.txt, sitemap.xml  Prêts pour un futur référencement
```

## Travailler sur le site

- HTML, CSS et JavaScript sans framework, sans étape de build.
- Seulement 5 classes CSS, en français et sans tiret : `bouton`, `discret` (bouton secondaire), `accueil`, `tube`, `fin`. Une seule classe par élément. Le reste se cible par la structure HTML, les `id` et les attributs `data-`.
- Tester en local avec Live Server (VS Code). Le JSON des personnages ne se charge pas en ouvrant le fichier directement.
- On travaille sur la branche `dev`. Seule une fusion vers `main` publie le site sur Netlify, et chaque publication coûte 15 crédits : on ne fusionne qu'avec l'accord de Clément.

Les règles détaillées (consignes du cours, direction artistique, conventions de code) sont dans [AGENTS.md](AGENTS.md).

## Suivi du projet

Mis à jour au fil du projet. Rendu et présentation : **vendredi 11 décembre 2026**.

### Fait

- [x] Wireframes validés par le prof (8 décembre)
- [x] Hébergement : dépôt GitHub relié à Netlify, branches `dev` et `main`
- [x] Les 4 pages en desktop, tablette et mobile
- [x] Nav fixe, dégradé au scroll, tube de pigmentation
- [x] Sélection de personnage (Mauvéine et Rivales avec leurs poses)
- [x] Visuel de la Fiole de décolorant (SVG dans la sélection de personnage)
- [x] Rivales : uniquement les visuels avec ciseaux, choix de la couleur par pastilles dans la sélection de personnage
- [x] Section équipe
- [x] Frise de l'histoire avec 4 images d'archives créditées
- [x] Images optimisées en WebP
- [x] Noindex, `robots.txt` et `sitemap.xml`
- [x] README et AGENTS.md
- [x] Classes renommées en français, une seule par élément (`discret`, `accueil`)
- [x] Mauvéine : repos et marche en WebP animé (`hero-repos.webp`, `hero-marche.webp`), fixes si l'animation est réduite, idle en haut de l'accueil
- [x] Retours W3C, WAVE, Alyze et OpenGraph : titles et description raccourcis, mots-clés revus, contraste du badge, og:site_name, twitter:card, JSON-LD VideoGame
- [x] Deuxième passe : h1 enrichi, slogan allégé, « Six couleurs, un jeu » en couleur automatique, mots-clés recentrés sur jeu de plateforme et Mauvéine, image de partage 1200 × 630 (`assets/img/partage.jpg`, provisoire en attendant les graphistes)
- [x] LCP mobile : Mauvéine en haut de l'accueil s'affiche d'abord en image fixe (16 Ko, `fetchpriority="high"`), l'animation la remplace après le chargement
- [x] Polices hébergées sur le site (`assets/fonts/`, WOFF2 latin, licence SIL OFL) avec preload : plus de Google Fonts bloquant l'affichage

### À faire

- [x] Animations branchées dans `poses` de `data/personnages.json` : Mauvéine (saut, attaque, mort), Rivales en 4 couleurs (marche, attaque, mort, sprites du jeu), Fiole (marche, attaque). Bouton « Dégât » renommé « Mort ». WebP sans perte, même cadre pour toutes les poses de Mauvéine, seuls les boutons des animations existantes s'affichent. Pas d'exports 2x prévus : on garde ces animations.
- [ ] Export HTML5 du jeu dans `jeu/`
- [ ] Photos du diorama et des objets dérivés
- [x] Illustrations de la frise « Mauvéine passe à l'action » (SVG des graphistes, `assets/img/histoire/`)
- [x] Équipe : pas d'avatars, seulement le nom et la fonction (décision du 13 décembre)
- [ ] Image de partage 1200 × 630 px
- [x] Source de l'image « Crude mauveine acetate » : pas nécessaire (décision du 13 décembre)
- [x] Textes validés par les game designers
- [x] Validation W3C (HTML et CSS) : aucune erreur le 13 décembre
- [ ] Mise en ligne jeudi 10 (fusion `dev` → `main`)
- [ ] QR code vendredi 11

## Crédits

- Portrait de W. H. Perkin : Elliott & Fry, Wellcome Collection, domaine public.
- Flacons et soie : Science Museum Group Collection, CC BY-NC-SA 4.0.
- Sons : freesound.org, Pixabay. Musiques : Bensound.
