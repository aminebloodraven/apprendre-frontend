const formulaire = document.querySelector(".ajout");
const champ = document.querySelector(".ajout__champ");
const compteur = document.querySelector(".compteur");
const liste = document.querySelector(".liste");

// 5. Récupérer les tâches depuis localStorage à l'ouverture
let taches = JSON.parse(localStorage.getItem("taches")) || [];

function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// 4. Mettre à jour le compteur des tâches non terminées
function majCompteur() {
  const restantes = taches.filter((t) => !t.terminee).length;
  compteur.textContent = restantes > 1 ? `${restantes} tâches restantes` : `${restantes} tâche restante`;
}

// Afficher toutes les tâches dans la liste
function afficherTaches() {
  liste.replaceChildren();

  taches.forEach((tache, index) => {
    const li = document.createElement("li");

    // 2 & 3. Span contenant le texte + bascule de l'état terminée au clic
    const span = document.createElement("span");
    span.textContent = tache.texte;
    if (tache.terminee) {
      span.classList.add("terminee");
    }

    span.addEventListener("click", () => {
      taches[index].terminee = !taches[index].terminee;
      sauvegarder();
      afficherTaches();
    });

    // 2. Bouton Supprimer qui retire la tâche de la page et du tableau
    const btnSupprimer = document.createElement("button");
    btnSupprimer.textContent = "Supprimer";
    btnSupprimer.type = "button";

    btnSupprimer.addEventListener("click", () => {
      taches.splice(index, 1);
      sauvegarder();
      afficherTaches();
    });

    li.append(span, " ", btnSupprimer);
    liste.append(li);
  });

  majCompteur();
}

// 1. À l'envoi du formulaire, ajouter la tâche sans recharger la page
formulaire.addEventListener("submit", (e) => {
  e.preventDefault();
  const texte = champ.value.trim();

  // Refuser une tâche vide ou composée uniquement d'espaces
  if (texte === "") return;

  taches.push({ texte: texte, terminee: false });
  champ.value = "";

  sauvegarder();
  afficherTaches();
});

// 6. La touche Échap vide le champ de saisie
champ.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    champ.value = "";
  }
});

// Affichage initial
afficherTaches();
