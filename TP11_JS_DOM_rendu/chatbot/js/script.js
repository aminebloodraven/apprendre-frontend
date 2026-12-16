// Cerveau de Zoro
const reponses = [
  {
    motsCles: ["bonjour", "salut", "hello", "coucou"],
    reponse: "Bonjour ! Je suis Zoro, ton assistant intelligent. Comment puis-je t'aider à réviser aujourd'hui ?"
  },
  {
    motsCles: ["qui es-tu", "qui es tu", "zoro", "presente"],
    reponse: "Je suis Zoro, un assistant intelligent conçu pour aider les étudiants à apprendre, réviser et comprendre leurs cours !"
  },
  {
    motsCles: ["html", "balise", "h1"],
    reponse: "En HTML, les balises structurent la page. Par exemple, la balise <h1> sert à définir le titre principal d'une page !"
  },
  {
    motsCles: ["css", "style", "design"],
    reponse: "Le CSS permet de mettre en forme ta page HTML : couleurs, polices, Flexbox, Grid et même le mode sombre !"
  },
  {
    motsCles: ["javascript", "js", "dom", "event", "événement"],
    reponse: "JavaScript et le DOM permettent de rendre ta page interactive : écouter les clics, gérer les formulaires et sauvegarder avec localStorage."
  },
  {
    motsCles: ["quiz", "exercice", "réviser", "reviser", "résumé", "resume"],
    reponse: "Je peux t'aider à faire tes exercices, créer des résumés de cours ou préparer un quiz ! Sur quel chapitre veux-tu travailler ?"
  },
  {
    motsCles: ["merci", "thanks"],
    reponse: "Avec plaisir ! Bon courage dans tes révisions, je reste disponible 24h/24."
  }
];

function repondre(message) {
  const texteMin = message.toLowerCase();
  for (const item of reponses) {
    if (item.motsCles.some((mot) => texteMin.includes(mot))) {
      return item.reponse;
    }
  }
  return "Je n'ai pas encore la réponse précise à cette question, mais je peux t'aider en HTML, CSS, JavaScript ou préparer un quiz !";
}

// Sélection des éléments du DOM
const chat = document.querySelector(".chat");
const zoneMessages = document.querySelector(".messages");
const formulaire = document.querySelector(".chat__form");
const champ = document.querySelector("#message");
const btnTheme = document.querySelector(".theme");
const btnEffacer = document.querySelector(".effacer");
const formAvis = document.querySelector(".avis-form");
const avisConfirmation = document.querySelector(".avis-confirmation");

const MESSAGE_BIENVENUE = "Bonjour ! Je suis Zoro. Comment puis-je vous aider ?";

// 3. Charger l'historique depuis localStorage
let historique = JSON.parse(localStorage.getItem("zoro_historique")) || [];

// 1. Fonction afficherMessage(texte, auteur)
function afficherMessage(texte, auteur) {
  const bulle = document.createElement("div");
  bulle.classList.add("message", auteur === "bot" ? "message--bot" : "message--user");
  bulle.textContent = texte;
  zoneMessages.append(bulle);

  // Défilement automatique jusqu'en bas
  zoneMessages.scrollTop = zoneMessages.scrollHeight;
}

// Afficher l'historique ou le message de bienvenue à l'ouverture
function chargerConversation() {
  zoneMessages.replaceChildren();
  if (historique.length === 0) {
    afficherMessage(MESSAGE_BIENVENUE, "bot");
  } else {
    historique.forEach((msg) => afficherMessage(msg.texte, msg.auteur));
  }
}

// 2 & 3. Envoi du formulaire + sauvegarde dans localStorage
formulaire.addEventListener("submit", (e) => {
  e.preventDefault();
  const texteUser = champ.value.trim();

  if (texteUser === "") return;

  // Afficher et enregistrer le message utilisateur
  afficherMessage(texteUser, "user");
  historique.push({ texte: texteUser, auteur: "user" });

  // Générer, afficher et enregistrer la réponse de Zoro
  const texteBot = repondre(texteUser);
  afficherMessage(texteBot, "bot");
  historique.push({ texte: texteBot, auteur: "bot" });

  localStorage.setItem("zoro_historique", JSON.stringify(historique));

  // Vider le champ et lui redonner le focus
  champ.value = "";
  champ.focus();
});

// 4. Gestion du thème sombre / clair et mémorisation dans localStorage
if (localStorage.getItem("zoro_theme") === "sombre") {
  chat.classList.add("chat--sombre");
  btnTheme.textContent = "Mode clair";
}

btnTheme.addEventListener("click", () => {
  chat.classList.toggle("chat--sombre");
  const estSombre = chat.classList.contains("chat--sombre");
  btnTheme.textContent = estSombre ? "Mode clair" : "Mode sombre";
  localStorage.setItem("zoro_theme", estSombre ? "sombre" : "clair");
});

// 5. Bouton Effacer la conversation
btnEffacer.addEventListener("click", () => {
  historique = [];
  localStorage.removeItem("zoro_historique");
  zoneMessages.replaceChildren();
  afficherMessage(MESSAGE_BIENVENUE, "bot");
});

// Bonus : empêcher le rechargement de la page sur le formulaire d'avis existant
if (formAvis) {
  formAvis.addEventListener("submit", (e) => {
    e.preventDefault();
    avisConfirmation.textContent = "Merci pour votre avis sur Zoro !";
    formAvis.reset();
  });
}

// Lancement au démarrage
chargerConversation();
