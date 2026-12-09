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
- Tester en local avec Live Server (VS Code). Le JSON des personnages ne se charge pas en ouvrant le fichier directement.
- On travaille sur la branche `dev`. Seule une fusion vers `main` publie le site sur Netlify, et chaque publication coûte 15 crédits : on ne fusionne qu'avec l'accord de Clément.

Les règles détaillées (consignes du cours, direction artistique, conventions de code) sont dans [AGENTS.md](AGENTS.md).

## Crédits

- Portrait de W. H. Perkin : Elliott & Fry, Wellcome Collection, domaine public.
- Flacons et soie : Science Museum Group Collection, CC BY-NC-SA 4.0.
- Sons : freesound.org, Pixabay. Musiques : Bensound.
