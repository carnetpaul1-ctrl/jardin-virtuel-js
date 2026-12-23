import Arbre from "./Arbre.js";

// Un chêne est un arbre qui produit des glands
export default class Chene extends Arbre {
    #glands;

    constructor(nom = "Chêne", hauteur = 50, feuilles = 1, racines = 10, branches = 0, saison = "Printemps", glands = 0) {
        super(nom, hauteur, "Vert", feuilles, racines, "glands", branches, 200, 500, saison);
        this.#glands = glands;
    }

    // Recrée un vrai Chene à partir des données lues dans le fichier JSON
    static fromJSON(d) {
        return new Chene(
            d.nom,
            d.hauteur,
            d.feuilles,
            d.racines,
            d.branches,
            d.saison,
            d.glands
        );
    }

    get glands() {
        return this.#glands;
    }

    produireGlands() {
        if (this.saison === "Automne") {
            this.#glands += 20;
        }
    }

    vieSaison() {
        super.vieSaison();
        this.produireGlands();
    }

    toString() {
        return `${super.toString()} Il porte ${this.#glands} glands.`;
    }

    toJSON() {
        return {
            ...super.toJSON(),   // tout ce que sauvegarde un arbre
            type: "Chene",       // on remplace le type
            glands: this.#glands  // ajout de ce qui est propre au chêne
        };
    }
}





