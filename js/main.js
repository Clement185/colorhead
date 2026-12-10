// Menu mobile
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

// Pigmentation : le fond passe du gris au violet foncé au fil du scroll,
// et le tube se remplit en même temps (0 % en haut, 100 % en bas).
// Le tube n'apparaît qu'au premier scroll.
const teintes = [
  [238, 238, 240], // gris 100
  [233, 229, 242], // gris 150
  [217, 204, 251], // violet 150
  [187, 159, 255], // violet 300
  [152, 103, 247], // violet 500
  [88, 39, 154], // violet 900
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

// Contraste WCAG entre deux couleurs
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

// Le texte passe en blanc quand le fond devient trop foncé,
// et les titres quittent le violet foncé quand il n'est plus lisible
// (3:1 suffit pour les grands titres selon les WCAG, 4,5:1 pour le texte courant).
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

// Mobile : copier l'adresse du site pour le rouvrir sur ordinateur
const boutonCopier = document.querySelector("[data-copier-lien]");

boutonCopier?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.origin + location.pathname);
    boutonCopier.textContent = "Lien copié";
  } catch {
    boutonCopier.textContent = location.host;
  }
});

// Accueil : Mauvéine s'affiche d'abord en image fixe légère (rapide à charger),
// puis l'animation la remplace une fois la page chargée, sauf si l'utilisateur
// a demandé à réduire les animations.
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
