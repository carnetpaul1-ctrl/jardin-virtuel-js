import Arbre from "./Arbre.js";

// Propriété propre au Chene
export default class Chene extends Arbre {
    #glands;


    //appelle le constructeur Arbre
    constructor(nom = "Chene", fruits = "glands") {
        super(nom, hauteur, "Vert", 1, 10, "glands", 0, 200, 500, "Printemps");
        this.#glands = 0;
    }
}