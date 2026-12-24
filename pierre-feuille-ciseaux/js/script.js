const emojis = { pierre: "✊", feuille: "✋", ciseaux: "✌️" };
const choixPossibles = ["pierre", "feuille", "ciseaux"];
const SCORE_FINAL = 5;

let scoreJoueur = 0;
let scoreOrdi = 0;
let manche = 0;

const boutons = document.querySelectorAll(".choix");
const affichageScoreJoueur = document.getElementById("score-joueur");
const affichageScoreOrdi = document.getElementById("score-ordi");
const affichageChoixJoueur = document.getElementById("choix-joueur");
const affichageChoixOrdi = document.getElementById("choix-ordi");
const message = document.getElementById("message");
const historique = document.getElementById("historique");
const boutonRejouer = document.getElementById("rejouer");

function jouer(choixJoueur) {
  // L'ordinateur choisit au hasard
  const choixOrdi = choixPossibles[Math.floor(Math.random() * 3)];
  manche++;

  let resultat;

  if (choixJoueur === choixOrdi) {
    resultat = "Égalité";
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "feuille" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "feuille")
  ) {
    resultat = "Gagné";
    scoreJoueur++;
  } else {
    resultat = "Perdu";
    scoreOrdi++;
  }

  // Mise à jour de l'affichage
  affichageChoixJoueur.textContent = emojis[choixJoueur];
  affichageChoixOrdi.textContent = emojis[choixOrdi];
  affichageScoreJoueur.textContent = scoreJoueur;
  affichageScoreOrdi.textContent = scoreOrdi;
  message.textContent = resultat + " !";

  // Historique : la dernière manche en haut
  const ligne = document.createElement("li");
  ligne.textContent = "Manche " + manche + " : " + choixJoueur + " contre " + choixOrdi + " - " + resultat;
  historique.prepend(ligne);

  // Fin de partie : premier à 5 points
  if (scoreJoueur === SCORE_FINAL || scoreOrdi === SCORE_FINAL) {
    if (scoreJoueur === SCORE_FINAL) {
      message.textContent = "Bravo, vous gagnez la partie !";
    } else {
      message.textContent = "L'ordinateur gagne la partie.";
    }
    boutons.forEach(function (bouton) {
      bouton.disabled = true;
    });
  }
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  manche = 0;

  affichageScoreJoueur.textContent = "0";
  affichageScoreOrdi.textContent = "0";
  affichageChoixJoueur.textContent = "?";
  affichageChoixOrdi.textContent = "?";
  message.textContent = "Faites votre choix pour commencer.";
  historique.innerHTML = "";

  boutons.forEach(function (bouton) {
    bouton.disabled = false;
  });
}

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    jouer(bouton.dataset.choix);
  });
});

boutonRejouer.addEventListener("click", reinitialiser);