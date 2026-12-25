import Jardin from "./src/Jardin.js";
import Arbre from "./src/Arbre.js";
import Chene from "./src/Chene.js";
import lancerMenu from "./src/menu.js";

const jardin = new Jardin();
jardin.charger();

// Si le jardin est vide (pas encore de sauvegarde), on plante deux arbres de départ
if (jardin.arbres.length === 0) {
    jardin.planter(new Arbre("Pommier", 30));
    jardin.planter(new Chene());
    jardin.sauvegarder();
}

await lancerMenu(jardin);