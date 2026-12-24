// ===== 1. Menu hamburger (mobile) =====
const boutonMenu = document.getElementById("bouton-menu");
const menu = document.getElementById("menu");

// Un clic sur le bouton ouvre ou ferme le menu
boutonMenu.addEventListener("click", function () {
  const ouvert = menu.classList.toggle("ouvert");
  boutonMenu.setAttribute("aria-expanded", ouvert);
});

// Le menu se referme quand on clique sur un lien
menu.addEventListener("click", function (evenement) {
  if (evenement.target.tagName === "A") {
    menu.classList.remove("ouvert");
    boutonMenu.setAttribute("aria-expanded", "false");
  }
});

// ===== 2. Validation du formulaire de réservation =====
const formulaire = document.getElementById("formulaire");
const retour = document.getElementById("retour");

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault(); // empêche le rechargement de la page

  const nom = document.getElementById("nom").value.trim();
  const dateTexte = document.getElementById("date").value;
  const personnes = Number(document.getElementById("personnes").value);

  retour.className = "erreur";

  // Vérification du nom
  if (nom.length < 2) {
    retour.textContent = "Écrivez votre nom.";
    return;
  }

  // Vérification de la date (obligatoire et pas dans le passé)
  if (dateTexte === "") {
    retour.textContent = "Choisissez une date.";
    return;
  }
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  if (new Date(dateTexte) < aujourdhui) {
    retour.textContent = "La date ne peut pas être dans le passé.";
    return;
  }

  // Vérification du nombre de personnes (entre 1 et 20)
  if (!Number.isInteger(personnes) || personnes < 1 || personnes > 20) {
    retour.textContent = "Le nombre de personnes doit être entre 1 et 20.";
    return;
  }

  // Tout est correct
  retour.className = "succes";
  retour.textContent =
    "Merci " + nom + " ! Table réservée pour " + personnes + " personne(s) le " + dateTexte + ".";
  formulaire.reset();
});