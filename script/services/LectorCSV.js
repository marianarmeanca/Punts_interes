/* 
   Servei LectorCSV: llegeix el fitxer CSV amb FileReader i el
   converteix en una llista d'objectes Espai / Atraccio / Museu.
*/
import { PuntInteres } from "../models/PuntInteres.js";
import { Espai } from "../models/Espai.js";
import { Atraccio } from "../models/Atraccio.js";
import { Museu } from "../models/Museu.js";
import { EXTENSIO_CSV, SEPARADOR_CSV, COLUMNES_CSV, TIPUS, MISSATGES } from "../const/const.js";
import { minuscules } from "../utils/text.js";

export class LectorCSV {

    // Comprova si el fitxer és CSV mirant els últims caràcters del nom
    static esCsv(fitxer) {
        const nom = minuscules(fitxer.name);
        return nom.slice(-EXTENSIO_CSV.length) === EXTENSIO_CSV;
    }

    // FileReader treballa amb esdeveniments (onload / onerror).
    // L'encapsulem en una promesa perquè des de fora es pugui fer servir await
    // (igual que el Geolocalitzador de la teoria).
    llegir(fitxer) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            // onload: el fitxer s'ha llegit; event.target.result conté el text
            reader.onload = (event) => resolve(event.target.result);
            reader.onerror = () => reject(new Error(MISSATGES.ERROR_LECTURA));
            reader.readAsText(fitxer, "UTF-8");
        });
    }

    // Converteix el text del CSV en una llista d'objectes.
    // Llança un error si la capçalera no té les columnes esperades.
    convertirAObjectes(text) {
        // Cada línia és una fila. trim() treu també el \r dels fitxers de Windows
        const linies = text.split("\n")
            .map((linia) => linia.trim())
            .filter((linia) => linia !== "");

        // Validació del format: la primera línia ha de ser la capçalera esperada
        const capcalera = linies[0].split(SEPARADOR_CSV).map((camp) => minuscules(camp));
        const capcaleraCorrecta = capcalera.length === COLUMNES_CSV.length &&
            capcalera.every((camp, i) => camp === COLUMNES_CSV[i]);
        if (!capcaleraCorrecta) {
            throw new Error(MISSATGES.FORMAT_INCORRECTE);
        }

        const punts = [];
        // slice(1): ens saltem la capçalera
        for (const linia of linies.slice(1)) {
            const valors = linia.split(SEPARADOR_CSV).map((valor) => valor.trim());

            // Les files amb un nombre de columnes incorrecte s'ignoren
            if (valors.length !== COLUMNES_CSV.length) {
                console.warn(`Fila ignorada (columnes incorrectes): ${linia}`);
                continue;
            }

            const punt = this.#crearPunt(valors);
            // Les files d'un tipus desconegut o sense coordenades vàlides s'ignoren
            if (punt !== null && punt.teCoordenadesValides()) {
                punts.push(punt);
            } else if (punt !== null) {
                // L'objecte s'ha creat (i ha sumat 1 al total) però no es guarda: es resta
                PuntInteres.restarElement();
            }
        }
        return punts;
    }

    // Mètode privat: tria la classe segons el tipus de la fila
    #crearPunt(valors) {
        // Desestructuració: cada variable rep el valor de la seva columna
        const [pais, codi, ciutat, tipus, nom, direccio, latitud, longitud,
               horaris, preu, descripcio, puntuacio, edat, moneda] = valors;

        switch (minuscules(tipus)) {
            case TIPUS.ESPAI:
                return new Espai(pais, codi, ciutat, tipus, nom, direccio, latitud, longitud, puntuacio);
            case TIPUS.ATRACCIO:
                return new Atraccio(pais, codi, ciutat, tipus, nom, direccio, latitud, longitud, puntuacio,
                                    horaris, preu, edat, moneda);
            case TIPUS.MUSEU:
                return new Museu(pais, codi, ciutat, tipus, nom, direccio, latitud, longitud, puntuacio,
                                 horaris, preu, moneda, descripcio);
            default:
                console.warn(`Tipus desconegut, fila ignorada: ${tipus}`);
                return null;
        }
    }
}
