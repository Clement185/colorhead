// Sélection de personnage : les données viennent de data/personnages.json.
// "poses" associe un état (repos, attaque…) à une image ; sans pose dédiée,
// l'image de base s'affiche. Les poses animées (WebP) restent fixes si
// l'utilisateur a demandé à réduire les animations.

const selection = document.querySelector("[data-selection]");
const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)");

if (selection) {
  const scene = selection.querySelector("[data-scene]");
  const listeChoix = selection.querySelector("[data-choix]");
  const listeCouleurs = selection.querySelector("[data-couleurs]");
  const champs = {
    nom: selection.querySelector("[data-nom]"),
    role: selection.querySelector("[data-role]"),
    description: selection.querySelector("[data-description]"),
    fiche: selection.querySelector("[data-caracteristiques]"),
  };
  const versionLongue = champs.description?.hasAttribute("data-longue");
  const boutonsEtat = selection.querySelectorAll("button[data-etat]");
  let personnageActuel = null;
  let couleurActuelle = null;

  // Seules les animations du personnage ont un bouton ; si l'animation en cours
  // n'existe pas pour lui, on passe à la première disponible.
  function afficherEtats(personnage) {
    const poses = (couleurActuelle || personnage).poses;
    const disponibles = [...boutonsEtat].filter((bouton) => bouton.dataset.etat in poses);
    for (const bouton of boutonsEtat) {
      bouton.parentElement.hidden = !disponibles.includes(bouton);
    }
    if (disponibles.length && !(scene.dataset.etat in poses)) choisirEtat(disponibles[0]);
  }

  function afficherVisuel(personnage) {
    const modele = couleurActuelle || personnage;
    const image = document.createElement("img");
    // Les Rivales ont leurs poses par couleur, les autres au niveau du personnage.
    const poses = modele.poses || personnage.poses;
    const pose = sansAnimation.matches ? null : poses[scene.dataset.etat];
    image.src = pose || modele.image;
    image.alt = modele.alt;
    scene.replaceChildren(image);
  }

  function afficherFiche(fiche) {
    if (!champs.fiche) return;
    champs.fiche.replaceChildren();
    for (const [intitule, valeur] of Object.entries(fiche)) {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = intitule;
      dd.textContent = valeur;
      champs.fiche.append(dt, dd);
    }
  }

  // Les Rivales existent en plusieurs couleurs : une pastille par couleur.
  function afficherCouleurs(personnage) {
    const couleurs = personnage.couleurs || [];
    couleurActuelle = couleurs.find((couleur) => couleur.image === personnage.image) || couleurs[0] || null;
    listeCouleurs.hidden = couleurs.length === 0;
    listeCouleurs.replaceChildren();

    for (const couleur of couleurs) {
      const pastille = document.createElement("button");
      pastille.type = "button";
      pastille.title = couleur.nom;
      pastille.setAttribute("aria-label", couleur.nom);
      pastille.setAttribute("aria-pressed", String(couleur === couleurActuelle));
      pastille.style.setProperty("--teinte", couleur.teinte);
      pastille.addEventListener("click", () => {
        couleurActuelle = couleur;
        afficherVisuel(personnage);
        for (const autre of listeCouleurs.querySelectorAll("button")) {
          autre.setAttribute("aria-pressed", String(autre === pastille));
        }
      });
      const element = document.createElement("li");
      element.append(pastille);
      listeCouleurs.append(element);
    }
  }

  function choisir(personnage, bouton) {
    personnageActuel = personnage;
    afficherCouleurs(personnage);
    champs.nom.textContent = personnage.nom;
    champs.role.textContent = personnage.role;
    champs.description.textContent = versionLongue ? personnage.description : personnage.resume;
    afficherFiche(personnage.fiche);
    afficherEtats(personnage);
    afficherVisuel(personnage);

    for (const autre of listeChoix.querySelectorAll("button")) {
      autre.setAttribute("aria-pressed", String(autre === bouton));
    }
  }

  fetch("data/personnages.json")
    .then((reponse) => reponse.json())
    .then(({ personnages }) => {
      personnages.forEach((personnage, index) => {
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.textContent = personnage.etiquette;
        bouton.setAttribute("aria-pressed", String(index === 0));
        bouton.addEventListener("click", () => choisir(personnage, bouton));
        const element = document.createElement("li");
        element.append(bouton);
        listeChoix.append(element);
      });
      choisir(personnages[0], listeChoix.querySelector("button"));
    })
    .catch(() => {
      // Sans les données (fichier ouvert hors serveur), la fiche statique reste affichée.
    });

  function choisirEtat(bouton) {
    scene.dataset.etat = bouton.dataset.etat;
    for (const autre of boutonsEtat) {
      autre.setAttribute("aria-pressed", String(autre === bouton));
    }
  }

  for (const bouton of boutonsEtat) {
    bouton.addEventListener("click", () => {
      choisirEtat(bouton);
      if (personnageActuel) afficherVisuel(personnageActuel);
    });
  }
}
