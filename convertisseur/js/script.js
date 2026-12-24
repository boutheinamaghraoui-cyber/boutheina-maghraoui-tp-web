// Pour longueur, masse et devise : chaque unité vaut X unités de base
// (mètre, kilogramme, dinar). Pour modifier un taux : changez le nombre.
const unites = {
  longueur: { mètre: 1, kilomètre: 1000, centimètre: 0.01, mile: 1609.344 },
  masse: { kilogramme: 1, gramme: 0.001, tonne: 1000, livre: 0.4536 },
  devise: { TND: 1, EUR: 3.4, USD: 3 },
  temperature: { Celsius: 0, Fahrenheit: 0, Kelvin: 0 },
};

const selectCategorie = document.getElementById("categorie");
const champValeur = document.getElementById("valeur");
const selectDepart = document.getElementById("depart");
const selectArrivee = document.getElementById("arrivee");
const boutonInverser = document.getElementById("inverser");
const erreur = document.getElementById("erreur");
const resultat = document.getElementById("resultat");

// Remplit les deux listes d'unités selon la catégorie choisie
function remplirUnites() {
  const noms = Object.keys(unites[selectCategorie.value]);

  selectDepart.innerHTML = "";
  selectArrivee.innerHTML = "";

  noms.forEach(function (nom) {
    selectDepart.append(new Option(nom, nom));
    selectArrivee.append(new Option(nom, nom));
  });

  selectArrivee.selectedIndex = 1; // l'unité d'arrivée est différente au départ
  convertir();
}

// La température a ses propres formules
function convertirTemperature(valeur, de, vers) {
  let celsius = valeur;
  if (de === "Fahrenheit") celsius = ((valeur - 32) * 5) / 9;
  if (de === "Kelvin") celsius = valeur - 273.15;

  if (vers === "Fahrenheit") return (celsius * 9) / 5 + 32;
  if (vers === "Kelvin") return celsius + 273.15;
  return celsius;
}

function convertir() {
  // On accepte la virgule : 12,5 devient 12.5
  const texte = champValeur.value.trim().replace(",", ".");

  if (texte === "") {
    erreur.textContent = "Saisissez une valeur.";
    resultat.textContent = "-";
    return;
  }
  if (isNaN(texte)) {
    erreur.textContent = "Ce n'est pas un nombre.";
    resultat.textContent = "-";
    return;
  }

  erreur.textContent = "";

  const valeur = Number(texte);
  const de = selectDepart.value;
  const vers = selectArrivee.value;
  let resultatNombre;

  if (selectCategorie.value === "temperature") {
    resultatNombre = convertirTemperature(valeur, de, vers);
  } else {
    const tableau = unites[selectCategorie.value];
    resultatNombre = (valeur * tableau[de]) / tableau[vers];
  }

  // Résultat arrondi à 4 chiffres après la virgule
  resultat.textContent =
    resultatNombre.toLocaleString("fr-FR", { maximumFractionDigits: 4 }) + " " + vers;
}

// Bouton Inverser : on échange les deux unités
boutonInverser.addEventListener("click", function () {
  const memoire = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = memoire;
  convertir();
});

selectCategorie.addEventListener("change", remplirUnites);
champValeur.addEventListener("input", convertir);
selectDepart.addEventListener("change", convertir);
selectArrivee.addEventListener("change", convertir);

// Touche Entrée : pas de rechargement de la page
document.getElementById("formulaire").addEventListener("submit", function (evenement) {
  evenement.preventDefault();
});

remplirUnites();