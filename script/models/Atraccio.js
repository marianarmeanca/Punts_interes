/* Model Atraccio  */
import { PuntInteres } from "./PuntInteres.js";
import { IVA, EDAT_ADULTA, MISSATGES } from "../const/const.js";
import { textANumero } from "../utils/text.js";
import { formatarPreuIva } from "../utils/format.js";

export class Atraccio extends PuntInteres {
    constructor(pais, codi, ciutat, tipus, nom, direccio, latitud, longitud, puntuacio,
                horaris, preu, edat, moneda) {
        // 1. super() crida el constructor de PuntInteres amb les dades comunes
        super(pais, codi, ciutat, tipus, nom, direccio, latitud, longitud, puntuacio);
        // 2. després, les propietats pròpies de l'atracció
        this.horaris = horaris;
        this.preu = textANumero(preu);
        this.edat = textANumero(edat);
        this.moneda = moneda;
    }

    // Preu amb o sense IVA segons el codi del país (constant IVA)
    preuIva() {
        return formatarPreuIva(this.preu, this.moneda, IVA[this.codi]);
    }

    // false si l'edat mínima és igual o superior a 18; true en cas contrari
    esApteTotPublic() {
        if (this.edat >= EDAT_ADULTA) {
            return false;
        }
        return true;
    }

    // Amplia el mètode de PuntInteres amb super i hi afegeix la informació pròpia
    detallLlista() {
        const [liniaBase] = super.detallLlista();
        let public_ = MISSATGES.MAJORS_EDAT;
        if (this.esApteTotPublic()) {
            public_ = MISSATGES.TOTS_PUBLICS;
        }
        return [`${liniaBase} | Horaris: ${this.horaris} | Preu: ${this.preuIva()} | ${public_}`];
    }
}
