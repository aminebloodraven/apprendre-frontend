// Erreur 1 : Il manquait le point (.) devant la classe "inscription" dans querySelector
const formulaire = document.querySelector(".inscription");
const champ = document.querySelector(".email");
const message = document.querySelector(".message");
const liste = document.querySelector(".liste");

// Erreur 2 : localStorage renvoie une chaîne JSON, il faut utiliser JSON.parse() pour récupérer le tableau
let inscrits = JSON.parse(localStorage.getItem("inscrits")) || [];

// Fonction pour afficher les inscrits déjà sauvegardés à l'ouverture de la page
function afficherInscrits() {
  liste.replaceChildren();
  inscrits.forEach((email) => {
    const li = document.createElement("li");
    li.textContent = email;
    liste.append(li);
  });
}
afficherInscrits();

// Erreur 3 : Le nom de l'événement est "submit" et non "onsubmit"
formulaire.addEventListener("submit", (e) => {
  // Erreur 4 : Il manquait e.preventDefault() pour empêcher le rechargement de la page à l'envoi
  e.preventDefault();

  // Erreur 5 : Pour récupérer la saisie d'un <input>, on utilise .value (et non .textContent)
  const email = champ.value.trim();
  if (email === "") return;

  inscrits.push(email);

  // Erreur 6 : Il faut convertir le tableau en chaîne JSON avec JSON.stringify() avant de le stocker
  localStorage.setItem("inscrits", JSON.stringify(inscrits));

  const li = document.createElement("li");
  // Erreur 7 : Utiliser textContent au lieu de innerHTML pour éviter les failles XSS
  li.textContent = email;
  liste.append(li);

  message.textContent = `Merci ${email} !`;
  champ.value = "";
});

function effacer() {
  liste.replaceChildren();
  inscrits = [];
  localStorage.removeItem("inscrits");
  message.textContent = "";
}

// Erreur 8 : Il faut passer la référence de la fonction (effacer) sans parenthèses (), sinon elle s'exécute immédiatement au chargement
document.querySelector(".effacer").addEventListener("click", effacer);
