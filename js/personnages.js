// Sélection de personnage : les données viennent de data/personnages.json.
// Les animations Lottie s'ajouteront dans "animations" quand elles seront exportées.

const selection = document.querySelector("[data-selection]");

if (selection) {
  const scene = selection.querySelector("[data-scene]");
  const listeChoix = selection.querySelector("[data-choix]");
  const champs = {
    nom: selection.querySelector("[data-nom]"),
    role: selection.querySelector("[data-role]"),
    description: selection.querySelector("[data-description]"),
    fiche: selection.querySelector("[data-caracteristiques]"),
  };
  const versionLongue = champs.description?.hasAttribute("data-longue");

  function afficherVisuel(personnage) {
    if (personnage.image) {
      const image = document.createElement("img");
      image.src = personnage.image;
      image.alt = personnage.alt;
      scene.replaceChildren(image);
    } else {
      const attente = document.createElement("p");
      attente.className = "a-venir";
      attente.textContent = `Animation de ${personnage.nom} à venir`;
      scene.replaceChildren(attente);
    }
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

  function choisir(personnage, bouton) {
    champs.nom.textContent = personnage.nom;
    champs.role.textContent = personnage.role;
    champs.description.textContent = versionLongue ? personnage.description : personnage.resume;
    afficherFiche(personnage.fiche);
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

  for (const bouton of selection.querySelectorAll("[data-etat]")) {
    if (bouton === scene) continue;
    bouton.addEventListener("click", () => {
      scene.dataset.etat = bouton.dataset.etat;
      for (const autre of selection.querySelectorAll("button[data-etat]")) {
        autre.setAttribute("aria-pressed", String(autre === bouton));
      }
    });
  }
}
