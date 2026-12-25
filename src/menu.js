import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import Arbre from "./Arbre.js";
import Chene from "./Chene.js";

export default async function lancerMenu(jardin) {
    const rl = readline.createInterface({ input, output });

    while (true) {
        console.log("\n=== MON JARDIN ===");
        console.log("1. Voir le jardin");
        console.log("2. Planter un arbre");
        console.log("3. Passer une saison");
        console.log("4. Sauvegarder");
        console.log("5. Effacer le jardin");
        console.log("6. Quitter");

        const choix = await rl.question("Votre choix : ");

        if (choix === "1") {
            for (const arbre of jardin.arbres) {
                console.log(arbre.toString());
            }
        } else if (choix === "2") {
            const nom = await rl.question("Nom de l'arbre : ");
            const hauteur = Number(await rl.question("Hauteur de départ (cm) : "));
            const espece = await rl.question("Espèce (1 = Arbre, 2 = Chêne) : ");

            if (espece === "2") {
                jardin.planter(new Chene(nom, hauteur));
            } else {
                jardin.planter(new Arbre(nom, hauteur));
            }
            console.log(`🌱 ${nom} est planté !`);

        } else if (choix === "3") {
            jardin.passerSaison();
            console.log("🍂 Une saison est passée.");

        } else if (choix === "4") {
            jardin.sauvegarder();
            console.log("💾 Jardin sauvegardé !");

        } else if (choix === "5") {
            const confirmation = await rl.question("⚠️ Tout effacer, sauvegarde comprise ? (o/n) : ");
            if (confirmation.toLowerCase() === "o") {
                jardin.raser();
                console.log("🪓 Le jardin a été rasé.");
            } else {
                console.log("Ouf, rien n'a été effacé.");
            }

        } else if (choix === "6") {
            console.log("Au revoir !");
            break;
        }

    }
    rl.close();
}