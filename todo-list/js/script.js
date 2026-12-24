const formulaire = document.getElementById("formulaire");
const champ = document.getElementById("champ");
const erreur = document.getElementById("erreur");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");

// On récupère les tâches sauvegardées (ou un tableau vide)
let taches = JSON.parse(localStorage.getItem("taches")) || [];

// Enregistre les tâches dans le navigateur
function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// Affiche toutes les tâches à l'écran
function afficher() {
  liste.innerHTML = "";

  taches.forEach(function (tache, index) {
    const li = document.createElement("li");
    if (tache.terminee) {
      li.classList.add("terminee");
    }

    // Case à cocher + texte dans un label
    const label = document.createElement("label");
    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    const texte = document.createElement("span");
    texte.textContent = tache.texte;
    label.append(caseACocher, texte);

    // Bouton supprimer
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.textContent = "Supprimer";

    // Quand on coche / décoche
    caseACocher.addEventListener("change", function () {
      tache.terminee = caseACocher.checked;
      sauvegarder();
      afficher();
    });

    // Quand on clique sur Supprimer
    boutonSupprimer.addEventListener("click", function () {
      taches.splice(index, 1);
      sauvegarder();
      afficher();
    });

    li.append(label, boutonSupprimer);
    liste.append(li);
  });

  // Compteur de tâches restantes
  const restantes = taches.filter(function (t) {
    return !t.terminee;
  }).length;
  compteur.textContent = restantes + " tâche(s) restante(s)";
}

// Ajout d'une tâche (bouton ou touche Entrée)
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();

  const texte = champ.value.trim();

  if (texte === "") {
    erreur.textContent = "Écrivez une tâche avant de l'ajouter.";
    return;
  }

  erreur.textContent = "";
  taches.push({ texte: texte, terminee: false });
  sauvegarder();
  afficher();
  champ.value = "";
});

afficher();