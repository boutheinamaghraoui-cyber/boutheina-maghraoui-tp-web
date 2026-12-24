"use strict";

/* ==========================================================
   CV / Portfolio – Boutheina Maghraoui
   1. Mode sombre / clair   2. Menu mobile   3. Retour en haut
   4. Compétences animées   5. Formulaire de contact
   ========================================================== */

/* ---------- 1. Mode sombre / clair ---------- */
const racine = document.documentElement;
const boutonTheme = document.querySelector(".bouton-theme");

/** Applique le thème et met à jour le texte du bouton. */
function appliquerTheme(theme) {
  racine.setAttribute("data-theme", theme);
  const estSombre = theme === "dark";
  boutonTheme.textContent = estSombre ? "Mode clair" : "Mode sombre";
  boutonTheme.setAttribute("aria-pressed", String(estSombre));
}

/** Thème de départ : choix enregistré, sinon préférence du système. */
function themeInitial() {
  try {
    const enregistre = localStorage.getItem("theme-cv");
    if (enregistre === "dark" || enregistre === "light") {
      return enregistre;
    }
  } catch (erreur) {
    // localStorage indisponible : on ignore
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

appliquerTheme(themeInitial());

boutonTheme.addEventListener("click", () => {
  const nouveau = racine.getAttribute("data-theme") === "dark" ? "light" : "dark";
  appliquerTheme(nouveau);
  try {
    localStorage.setItem("theme-cv", nouveau);
  } catch (erreur) {
    // localStorage indisponible : on ignore
  }
});

/* ---------- 2. Menu mobile ---------- */
const boutonMenu = document.querySelector(".bouton-menu");
const menu = document.getElementById("menu");

boutonMenu.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("ouvert");
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
});

// Le menu se referme après un clic sur un lien
menu.addEventListener("click", (evenement) => {
  if (evenement.target.tagName === "A") {
    menu.classList.remove("ouvert");
    boutonMenu.setAttribute("aria-expanded", "false");
  }
});

/* ---------- 3. Bouton « retour en haut » ---------- */
const boutonHaut = document.querySelector(".retour-haut");

window.addEventListener("scroll", () => {
  boutonHaut.hidden = window.scrollY < 400;
});

boutonHaut.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- 4. Compétences animées à l'apparition ---------- */
const competences = document.querySelectorAll(".competence");

// On lit le niveau (data-niveau) et on le donne au CSS via une variable
competences.forEach((competence) => {
  const barre = competence.querySelector(".barre-remplie");
  barre.style.setProperty("--niveau", barre.dataset.niveau + "%");
});

const observateur = new IntersectionObserver(
  (entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        entree.target.classList.add("anime");
        observateur.unobserve(entree.target);
      }
    });
  },
  { threshold: 0.4 }
);

competences.forEach((competence) => observateur.observe(competence));

/* ---------- 5. Formulaire de contact (validation côté client) ---------- */
const formulaire = document.getElementById("formulaire-contact");
const confirmation = document.getElementById("confirmation");
const MODELE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Affiche ou efface le message d'erreur d'un champ. */
function afficherErreur(champ, texte) {
  const zoneErreur = document.getElementById("erreur-" + champ.id);
  zoneErreur.textContent = texte;
  champ.setAttribute("aria-invalid", texte ? "true" : "false");
}

/** Vérifie un champ et renvoie true s'il est valide. */
function verifierChamp(champ) {
  const valeur = champ.value.trim();
  let message = "";

  if (champ.id === "nom" && valeur.length < 2) {
    message = "Saisissez votre nom (2 caractères minimum).";
  } else if (champ.id === "email" && !MODELE_EMAIL.test(valeur)) {
    message = "Saisissez une adresse email valide, par exemple nom@domaine.tn.";
  } else if (champ.id === "message" && valeur.length < 10) {
    message = "Écrivez un message d'au moins 10 caractères.";
  }

  afficherErreur(champ, message);
  return message === "";
}

const champs = formulaire.querySelectorAll("input, textarea");

// Retire l'erreur dès que la personne corrige le champ
champs.forEach((champ) => {
  champ.addEventListener("input", () => {
    if (champ.getAttribute("aria-invalid") === "true") {
      verifierChamp(champ);
    }
  });
});

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  confirmation.textContent = "";

  let toutEstValide = true;
  champs.forEach((champ) => {
    if (!verifierChamp(champ)) {
      toutEstValide = false;
    }
  });

  if (toutEstValide) {
    // Pas de serveur dans ce TP : on confirme la validation puis on vide le formulaire
    confirmation.textContent =
      "Message validé. Ce site n'a pas de serveur : écrivez-moi directement à boutheina.maghraoui@esen.tn.";
    formulaire.reset();
  }
});