/* 
   Model Museu (hereta de PuntInteres).
   Afegeix horaris, preu, moneda i descripció.
   */
import { PuntInteres } from "./PuntInteres.js";
import { IVA } from "../const/const.js";
import { textANumero } from "../utils/text.js";
import { formatarPreuIva } from "../utils/format.js";

export class Museu extends PuntInteres {
    constructor(pais, codi, ciutat, tipus, nom, direccio, latitud, longitud, puntuacio,
                horaris, preu, moneda, descripcio) {
        // 1. super() crida el constructor de PuntInteres amb les dades comunes
        super(pais, codi, ciutat, tipus, nom, direccio, latitud, longitud, puntuacio);
        // 2. després, les propietats pròpies del museu
        this.horaris = horaris;
        this.preu = textANumero(preu);
        this.moneda = moneda;
        this.descripcio = descripcio;
    }

    // Preu amb o sense IVA segons el codi del país (constant IVA)
    preuIva() {
        return formatarPreuIva(this.preu, this.moneda, IVA[this.codi]);
    }

    // Amplia el mètode de PuntInteres: afegeix horaris, preu i la descripció en una segona línia
    detallLlista() {
        const [liniaBase] = super.detallLlista();
        return [
            `${liniaBase} | Horaris: ${this.horaris} | Preu: ${this.preuIva()}`,
            `Descripció: ${this.descripcio}`
        ];
    }
}
