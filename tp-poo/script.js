// ==========================================
// Exercice 1 : un livre
// ==========================================
console.log("--- Exercice 1 ---");

class Livre {
  constructor(titre, auteur, pages) {
    this.titre = titre;
    this.auteur = auteur;
    this.pages = pages;
  }
}

const livre1 = new Livre("Le Petit Prince", "Antoine de Saint-Exupéry", 96);
const livre2 = new Livre("L'Étranger", "Albert Camus", 184);
const livre3 = new Livre("La Boîte à Merveilles", "Ahmed Sefrioui", 240);

console.log(livre1.titre);
console.log(livre2.auteur);
console.log(livre3.pages);

livre1.pages = 120;
console.log(livre1);


// ==========================================
// Exercice 2 : un compte bancaire
// ==========================================
console.log("--- Exercice 2 ---");

class Compte {
  constructor(titulaire, solde) {
    this.titulaire = titulaire;
    this.solde = solde;
  }

  afficherSolde() {
    console.log(this.titulaire + " : " + this.solde + " DH");
  }

  deposer(montant) {
    this.solde += montant;
  }

  retirer(montant) {
    if (montant > this.solde) {
      console.log("Solde insuffisant");
    } else {
      this.solde -= montant;
    }
  }
}

const compte1 = new Compte("Sara", 1000);
compte1.afficherSolde();

compte1.deposer(500);
compte1.afficherSolde();

compte1.retirer(200);
compte1.afficherSolde();

compte1.retirer(5000);
compte1.afficherSolde();


// ==========================================
// Exercices 3 et 4 : des employés + redéfinition
// ==========================================
console.log("--- Exercices 3 et 4 ---");

class Employe {
  constructor(nom, salaire) {
    this.nom = nom;
    this.salaire = salaire;
  }

  sePresenter() {
    console.log("Je suis " + this.nom);
  }
}

class Manager extends Employe {
  constructor(nom, salaire, equipe) {
    super(nom, salaire);
    this.equipe = equipe;
  }

  // Exercice 4 : redéfinition de sePresenter()
  sePresenter() {
    console.log("Je suis " + this.nom + ", manager de l'équipe " + this.equipe);
  }
}

const employe1 = new Employe("Omar", 5000);
const manager1 = new Manager("Lina", 9000, "Web");

console.log(manager1.salaire);
console.log(manager1.equipe);

employe1.sePresenter();
manager1.sePresenter();


// ==========================================
// Exercice 5 : une playlist (composition)
// ==========================================
console.log("--- Exercice 5 ---");

class Chanson {
  constructor(titre, artiste) {
    this.titre = titre;
    this.artiste = artiste;
  }
}

class Playlist {
  constructor(nom) {
    this.nom = nom;
    this.chansons = [];
  }

  ajouter(chanson) {
    this.chansons.push(chanson);
  }

  nombre() {
    return this.chansons.length;
  }

  afficher() {
    for (let i = 0; i < this.chansons.length; i++) {
      console.log(this.chansons[i].titre + " - " + this.chansons[i].artiste);
    }
  }
}

const maPlaylist = new Playlist("Ma playlist");
maPlaylist.ajouter(new Chanson("Ya Rayah", "Rachid Taha"));
maPlaylist.ajouter(new Chanson("Aicha", "Khaled"));
maPlaylist.ajouter(new Chanson("Imagine", "John Lennon"));

console.log("Nombre de chansons :", maPlaylist.nombre());
maPlaylist.afficher();


// ==========================================
// Exercice 6 : la playlist dans la page
// ==========================================
const inputTitre = document.getElementById("titre");
const inputArtiste = document.getElementById("artiste");
const btnAjouter = document.getElementById("btnAjouter");
const compteur = document.getElementById("compteur");
const liste = document.getElementById("liste");

function afficherPage() {
  liste.innerHTML = "";

  for (let i = 0; i < maPlaylist.chansons.length; i++) {
    const li = document.createElement("li");
    li.textContent = maPlaylist.chansons[i].titre + " - " + maPlaylist.chansons[i].artiste;
    liste.appendChild(li);
  }

  const total = maPlaylist.nombre();
  compteur.textContent = total + (total > 1 ? " chansons" : " chanson");
}

btnAjouter.addEventListener("click", function () {
  const titre = inputTitre.value.trim();
  const artiste = inputArtiste.value.trim();

  if (titre === "" || artiste === "") {
    return;
  }

  const nouvelleChanson = new Chanson(titre, artiste);
  maPlaylist.ajouter(nouvelleChanson);
  afficherPage();

  inputTitre.value = "";
  inputArtiste.value = "";
});

// Affichage initial au chargement de la page
afficherPage();