export default class Arbre {
  // 1. Les champs privés, déclarés en haut de la classe
  #nom;
  #hauteur;
  #hauteurMax;
  #feuilles;
  #feuillesMax;
  #couleurFeuilles; 
  #racines;
  #fruit; 
  #branches;
  #saison;

  // 2. Une donnée partagée par TOUS les arbres
  static SAISONS = ["Printemps", "Eté", "Automne", "Hiver"];

  // 3. Le constructeur, appelé à chaque « new Arbre(...) », il comprend les paramètres par défaut
  constructor(nom, hauteur = 1, couleurFeuilles = "", feuilles = 1, racines = "", fruit = "", branches = 0, hauteurMax = 100, feuillesMax = 500, saison = "Printemps") {   
  
  // 4. On range chaque paramètre dans son champ privé    this.#nom = nom;
    this.#hauteur = hauteur;
    this.#hauteurMax = hauteurMax;
    this.#feuilles = feuilles;
    this.#feuillesMax = feuillesMax;
    this.#couleurFeuilles = couleurFeuilles;
    this.#racines = racines;
    this.#fruit = fruit;
    this.#branches = branches;
    this.#saison = saison;

  }
}