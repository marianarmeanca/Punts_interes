/* 
   Model LlistaPuntsInteres: gestiona la col·lecció de punts d'interès
   (afegir, esborrar, filtrar, ordenar i obtenir els tipus).
*/
import { PuntInteres } from "./PuntInteres.js";
import { TIPUS_TOTS, ORDRE } from "../const/const.js";
import { minuscules } from "../utils/text.js";

export class LlistaPuntsInteres {
    // Array privat: ningú de fora el pot substituir ni modificar directament
    #punts = [];

    // Afegeix tots els punts llegits del CSV
    afegir(punts) {
        this.#punts.push(...punts);
    }

    // Esborra un punt per la seva id i actualitza el total static
    esborrar(id) {
        const posicio = this.#punts.findIndex((punt) => punt.id === id);
        if (posicio !== -1) {
            this.#punts.splice(posicio, 1);
            PuntInteres.restarElement();
        }
    }

    // Buida la llista i reinicia el comptador
    buidar() {
        this.#punts = [];
        PuntInteres.reiniciarTotal();
    }

    get total() {
        return this.#punts.length;
    }

    get primer() {
        return this.#punts[0];
    }

    // Tipus diferents de la llista. Un Set no admet valors repetits,
    // així cada tipus surt una sola vegada al desplegable.
    obtenirTipus() {
        const tipus = new Set();
        for (const punt of this.#punts) {
            tipus.add(punt.tipus);
        }
        return tipus;
    }

    // Aplica els tres filtres combinats i retorna un array NOU:
    //  1. tipus: "tots" o un tipus concret
    //  2. nom: el nom ha de contenir el text (sense distingir majúscules i minúscules)
    //  3. ordre: alfabètic ascendent o descendent amb localeCompare
    filtrar(tipus, nom, ordre) {
        const textCerca = minuscules(nom);

        const filtrats = this.#punts
            .filter((punt) => tipus === TIPUS_TOTS || punt.tipus === tipus)
            .filter((punt) => minuscules(punt.nom).includes(textCerca));

        // localeCompare ordena correctament paraules amb accents (À, Ç...)
        if (ordre === ORDRE.DESC) {
            return filtrats.sort((a, b) => b.nom.localeCompare(a.nom));
        }
        return filtrats.sort((a, b) => a.nom.localeCompare(b.nom));
    }
}
