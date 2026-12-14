const entete = document.querySelector("body > header");
const boutonMenu = document.querySelector("body > header button");

boutonMenu.addEventListener("click", () => {
  const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
  boutonMenu.setAttribute("aria-expanded", String(!ouvert));
  entete.toggleAttribute("data-ouvert", !ouvert);
});

document.addEventListener("keydown", (evenement) => {
  if (evenement.key === "Escape" && entete.hasAttribute("data-ouvert")) {
    boutonMenu.click();
    boutonMenu.focus();
  }
});

const teintes = [
  [238, 238, 240],
  [233, 229, 242],
  [217, 204, 251],
  [187, 159, 255],
  [152, 103, 247],
  [88, 39, 154],
];
const encre = [20, 17, 35];
const blanc = [255, 255, 255];
const violetTitre = [88, 39, 154];
const tube = document.querySelector(".tube");
const valeurTube = document.querySelector(".tube > span");

function melanger(progression) {
  const position = progression * (teintes.length - 1);
  const index = Math.min(Math.floor(position), teintes.length - 2);
  const t = position - index;
  const [a, b] = [teintes[index], teintes[index + 1]];
  return a.map((canal, i) => Math.round(canal + (b[i] - canal) * t));
}

function luminance(couleur) {
  const [r, g, b] = couleur.map((canal) => {
    const c = canal / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a, b) {
  const [claire, sombre] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (claire + 0.05) / (sombre + 0.05);
}

function couleursTexte(fond) {
  const texte = contraste(fond, encre) >= contraste(fond, blanc) ? encre : blanc;
  const titre = contraste(fond, violetTitre) >= 3 ? violetTitre : texte;
  return { texte, titre };
}

function pigmenter() {
  const hauteur = document.documentElement.scrollHeight - innerHeight;
  const progression = hauteur > 0 ? Math.min(scrollY / hauteur, 1) : 0;
  const fond = melanger(progression);
  const { texte, titre } = couleursTexte(fond);
  document.body.style.setProperty("--fond", `rgb(${fond})`);
  document.body.style.setProperty("--texte", `rgb(${texte})`);
  document.body.style.setProperty("--titre", `rgb(${titre})`);

  if (tube) {
    tube.toggleAttribute("data-visible", scrollY > 0);
    tube.style.setProperty("--pigment", progression.toFixed(3));
    valeurTube.textContent = `${Math.round(progression * 100)} %`;
  }
}

let enAttente = false;
addEventListener("scroll", () => {
  if (enAttente) return;
  enAttente = true;
  requestAnimationFrame(() => {
    pigmenter();
    enAttente = false;
  });
}, { passive: true });
addEventListener("resize", pigmenter);
pigmenter();

const boutonCopier = document.querySelector("[data-copier-lien]");

boutonCopier?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.origin + location.pathname);
    boutonCopier.textContent = "Lien copié";
  } catch {
    boutonCopier.textContent = location.host;
  }
});

const imageAnimee = document.querySelector("img[data-anime]");

if (imageAnimee && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addEventListener("load", () => {
    const animation = new Image();
    animation.src = imageAnimee.dataset.anime;
    animation.decode().then(() => {
      imageAnimee.src = animation.src;
    }).catch(() => {});
  });
}

for (const bouton of document.querySelectorAll("model-viewer button[aria-controls]")) {
  bouton.addEventListener("click", () => {
    const ouvert = bouton.getAttribute("aria-expanded") === "true";
    for (const autre of document.querySelectorAll("model-viewer button[aria-controls]")) {
      autre.setAttribute("aria-expanded", "false");
      document.getElementById(autre.getAttribute("aria-controls")).hidden = true;
    }
    bouton.setAttribute("aria-expanded", String(!ouvert));
    document.getElementById(bouton.getAttribute("aria-controls")).hidden = ouvert;
  });
}

const boutonJeu = document.querySelector("[data-lancer-jeu]");
const cadreJeu = document.querySelector("iframe[data-src]");

boutonJeu?.addEventListener("click", () => {
  cadreJeu.src = cadreJeu.dataset.src;
  boutonJeu.textContent = "Recommencer";
  cadreJeu.focus();
});

// Plein écran : lance le jeu s'il ne tourne pas encore, puis agrandit l'iframe (Échap pour sortir)
const boutonPleinEcran = document.querySelector("[data-plein-ecran]");

boutonPleinEcran?.addEventListener("click", () => {
  if (!cadreJeu.getAttribute("src")) boutonJeu.click();
  cadreJeu.requestFullscreen?.();
  cadreJeu.focus();
});

const scene3d = document.querySelector("model-viewer");

if (scene3d) {
  new IntersectionObserver((entrees, observateur) => {
    if (!entrees.some((entree) => entree.isIntersecting)) return;
    observateur.disconnect();
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js";
    document.head.append(script);
  }, { rootMargin: "400px" }).observe(scene3d);
}
