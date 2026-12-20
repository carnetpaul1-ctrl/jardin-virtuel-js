import Arbre from "./Arbre.js";

// Un chêne est un arbre qui produit des glands
export default class Chene extends Arbre {
    #glands;

    // Appelle le constructeur d'Arbre avec les valeurs d'un chêne
    constructor(nom = "Chêne", hauteur = 50) {
        super(nom, hauteur, "Vert", 1, 10, "glands", 0, 200, 500, "Printemps");
        this.#glands = 0;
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





