// 1. Sélection des éléments au début du script
const carte = document.querySelector(".carte");
const photo = document.querySelector(".photo");
const nom = document.querySelector(".nom");
const filiere = document.querySelector(".filiere");
const competencesListe = document.querySelector(".competences");
const details = document.querySelector(".details");
const btnVoir = document.querySelector(".voir");
const btnActiver = document.querySelector(".activer");

// 2. Remplacer le texte du nom et de la filière par vos propres informations
nom.textContent = "Amine Darkaoui";
filiere.textContent = "Développement Chatbots & IA (2ème année)";

// 3. Donner à l'image un texte alternatif adapté et une largeur de 80 pixels
photo.alt = "Photo de profil d'Amine Darkaoui";
photo.style.width = "80px";

// 4. À partir d'un tableau de 4 compétences, créer un élément li par compétence
const competences = ["HTML5 / CSS3", "JavaScript DOM", "Python & NLP", "Git / GitHub"];

competences.forEach((comp) => {
  const li = document.createElement("li");
  li.textContent = comp;
  competencesListe.append(li);
});

// 5. Le bouton .voir affiche ou masque les détails (classe masque)
btnVoir.addEventListener("click", () => {
  details.classList.toggle("masque");
  if (details.classList.contains("masque")) {
    btnVoir.textContent = "Voir les détails";
  } else {
    btnVoir.textContent = "Masquer les détails";
  }
});

// 6. Le bouton .activer ajoute ou retire la classe carte--active sur la carte
btnActiver.addEventListener("click", () => {
  carte.classList.toggle("carte--active");
});

// 7. Un clic sur une compétence la supprime de la liste (délégation avec e.target)
competencesListe.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.remove();
  }
});
