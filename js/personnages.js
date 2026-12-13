// Sélection de personnage (données dans data/personnages.json)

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

  // Boutons des animations du perso uniquement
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
    // Rivales : une pose par couleur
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

  // Pastilles de couleur des Rivales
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
      // sans serveur : on garde la fiche du HTML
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
