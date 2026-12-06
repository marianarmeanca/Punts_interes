/*
   Model PuntInteres: classe base de tots els punts d'interès.
  */
import { textANumero } from "../utils/text.js";

export class PuntInteres {
    // Atributs privats (#): només es poden llegir/modificar des de dins de la
    // classe, a través dels getters/setters. Així l'id no es pot canviar per
    // error des de fora i el codi de país sempre queda en majúscules.
    #id;
    #pais;
    #codi;
    #ciutat;

    // Atributs static: són de la classe, no de cada objecte.
    // totalPuntsInteres compta quants punts hi ha carregats i seguentId és l'id que toca.
    static totalPuntsInteres = 0;
    static seguentId = 1;

    constructor(pais, codi, ciutat, tipus, nom, direccio, latitud, longitud, puntuacio) {
        // L'id és únic: el genera la classe i no es repeteix encara que s'esborrin punts
        this.#id = PuntInteres.seguentId;
        PuntInteres.seguentId++;

        // Els atributs privats es guarden a través dels setters
        this.pais = pais;
        this.codi = codi;
        this.ciutat = ciutat;

        // Atributs públics
        this.tipus = tipus;
        this.nom = nom;
        this.direccio = direccio;
        this.latitud = latitud;
        this.longitud = longitud;
        this.puntuacio = textANumero(puntuacio);

        PuntInteres.totalPuntsInteres++;
    }

    // ---------- Getters i setters ----------
    get id() {
        return this.#id;
    }

    set id(valor) {
        // Només s'accepten enters positius
        if (Number.isInteger(valor) && valor > 0) {
            this.#id = valor;
        }
    }

    get pais() {
        return this.#pais;
    }

    set pais(valor) {
        this.#pais = valor;
    }

    get codi() {
        return this.#codi;
    }

    set codi(valor) {
        // El codi sempre en majúscules perquè coincideixi amb les claus de la constant IVA
        this.#codi = valor.toUpperCase();
    }

    get ciutat() {
        return this.#ciutat;
    }

    set ciutat(valor) {
        this.#ciutat = valor;
    }

    // ---------- Mètodes static ----------
    // Total de punts d'interès carregats (es mostra al comptador)
    static obtenirTotalElements() {
        return PuntInteres.totalPuntsInteres;
    }

    // Es crida quan s'esborra un punt de la llista
    static restarElement() {
        if (PuntInteres.totalPuntsInteres > 0) {
            PuntInteres.totalPuntsInteres--;
        }
    }

    // Es crida quan es neteja tota la llista
    static reiniciarTotal() {
        PuntInteres.totalPuntsInteres = 0;
    }

    // ---------- Mètodes ----------
    // Retorna true si la latitud i la longitud són coordenades vàlides
    teCoordenadesValides() {
        return this.#esCoordenadaValida(this.latitud, 90) && this.#esCoordenadaValida(this.longitud, 180);
    }

    // Mètode privat: només el fa servir la pròpia classe per validar
    #esCoordenadaValida(valor, maxim) {
        const numero = textANumero(valor);
        return !Number.isNaN(numero) && Math.abs(numero) <= maxim;
    }

    // Línies de text que es mostren a la llista.
    // Les classes filles el sobreescriuen i l'amplien amb super (polimorfisme).
    detallLlista() {
        return [`${this.ciutat} | Tipus: ${this.tipus}`];
    }
}
