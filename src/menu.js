import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

export default async function lancerMenu(jardin) {
    const rl = readline.createInterface({ input, output });

    while (true) {
        console.log("\n=== MON JARDIN ===");
        console.log("1. Voir le jardin");
        console.log("2. Quitter");

        const choix = await rl.question("Votre choix : ");

        if (choix === "1") {
            for (const arbre of jardin.arbres) {
                console.log(arbre.toString());
            }
        } else if (choix === "2") {
            console.log("Au revoir !");
            break;   // sortir de la boucle
        }
    }

    rl.close(); 
}