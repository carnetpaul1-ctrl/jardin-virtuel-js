import Arbre from "./Arbre.js";
import Chene from "./Chene.js";

export default class Jardin {
    #arbres = [];   // au départ, le jardin est vide

    // Ajoute un arbre au jardin
    planter(arbre) {
        this.#arbres.planter(arbre);
    }

    // Donne accès à la liste des arbres
    get arbres() {
        return this.#arbres;
    }

    // Fait vivre la saison à tous les arbres, puis passe à la suivante
    passerSaison() {
        for (const arbre of this.#arbres) {
            arbre.vieSaison();       // les effets de la saison (feuilles, hauteur)
            arbre.saisonSuivante();       // passer à la saison suivante
        }
    }
}