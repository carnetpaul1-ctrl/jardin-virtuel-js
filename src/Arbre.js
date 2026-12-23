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
    constructor(nom = "", hauteur = 1, couleurFeuilles = "", feuilles = 1, racines = 10, fruit = "", branches = 0, hauteurMax = 100, feuillesMax = 500, saison = "Printemps") {

        // 4. On range chaque paramètre dans son champ privé    
        this.#nom = nom;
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

    // Recrée un vrai Arbre à partir des données lues dans le fichier JSON
    static fromJSON(d) {
        return new Arbre(
            d.nom,
            d.hauteur,
            d.couleurFeuilles,
            d.feuilles,
            d.racines,
            d.fruit,
            d.branches,
            d.hauteurMax,
            d.feuillesMax,
            d.saison
        );
    }


    get nom() {
        return this.#nom;
    }

    get hauteur() {
        return this.#hauteur;
    }

    get feuilles() {
        return this.#feuilles;
    }

    get couleurFeuilles() {
        return this.#couleurFeuilles;
    }

    get racines() {
        return this.#racines;
    }

    get fruit() {
        return this.#fruit;
    }

    get branches() {
        return this.#branches;
    }

    get saison() {
        return this.#saison;
    }




    pousser() {
        if (this.#hauteur < this.#hauteurMax) {
            this.#hauteur += 5;
        }
        this.#hauteur = Math.min(this.#hauteur, this.#hauteurMax);
    }

    couper() {
        if (this.#hauteur > 0) {
            this.#hauteur -= 5;
        }
        this.#hauteur = Math.max(this.#hauteur, 0);
    }

    genererFeuilles() {
        if (this.#feuilles < this.#feuillesMax) {
            this.#feuilles += 50;
        }
        this.#feuilles = Math.min(this.#feuilles, this.#feuillesMax);
    }

    perdreFeuille() {
        if (this.#feuilles > 0) {
            this.#feuilles -= 50;
        }
        this.#feuilles = Math.max(this.#feuilles, 0);
    }

    vieSaison() {
        if (["Printemps", "Eté"].includes(this.#saison)) {
            this.genererFeuilles();
            this.pousser();
        }
        else {
            this.couper();
            this.perdreFeuille();
        }
    }

    saisonSuivante() {
        // 1. Trouver la position de la saison actuelle dans la liste
        const position = Arbre.SAISONS.indexOf(this.#saison);

        // 2. Calculer la position suivante (après Hiver, on revient à 0)
        const suivante = (position + 1) % Arbre.SAISONS.length;

        // 3. Ranger la nouvelle saison dans l'arbre
        this.#saison = Arbre.SAISONS[suivante];

        // 4. Si on revient au Printemps, un cycle est terminé : les racines poussent
        if (suivante === 0) {
            this.#racines += 10;
        }
    }

    toString() {
        return `L\'arbre ${this.#nom} fait ${this.#hauteur} de hauteur !`;
    }

    toJSON() {
        return {
            type: "Arbre",
            nom: this.#nom,
            hauteur: this.#hauteur,
            couleurFeuilles: this.#couleurFeuilles,
            feuilles: this.#feuilles,
            racines: this.#racines,
            fruit: this.#fruit,
            branches: this.#branches,
            hauteurMax: this.#hauteurMax,
            feuillesMax: this.#feuillesMax,
            saison: this.#saison


            // valable pour TOUS les champs privés
        };
    }
}


