import Arbre from "./Arbre.js";
import Chene from "./Chene.js";
import fs from "node:fs";

export default class Jardin {
    #arbres = [];   // au départ, le jardin est vide

    // Ajoute un arbre au jardin
    planter(arbre) {
        this.#arbres.push(arbre);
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

    // Écrit tous les arbres du jardin dans un fichier JSON
    sauvegarder(chemin = "sauvegarde.json") {
        const texte = JSON.stringify(this.#arbres, null, 2);
        fs.writeFileSync(chemin, texte, "utf-8");
    }

    // Recharge les arbres depuis le fichier JSON
    charger(chemin = "sauvegarde.json") {
        if (!fs.existsSync(chemin)) {
            return;   // pas de sauvegarde : on garde le jardin vide
        }
        const texte = fs.readFileSync(chemin, "utf-8");
        const donnees = JSON.parse(texte);

        this.#arbres = [];   // on vide le jardin avant de le remplir
        for (const d of donnees) {
            if (d.type === "Chene") {
                this.planter(Chene.fromJSON(d));
            } else {
                this.planter(Arbre.fromJSON(d));
            }
        }
    }

    // Rase le jardin : vide la liste et supprime la sauvegarde
    raser(chemin = "sauvegarde.json") {
        this.#arbres = [];
        if (fs.existsSync(chemin)) {
            fs.unlinkSync(chemin);
        }
    }
}