/* 
   Classe Mapa: encapsula el mapa de Leaflet (variable global L).
   La resta de l'aplicació no fa servir L directament: crida aquests mètodes.
   */
import {
    LAT_DEFECTE, LONG_DEFECTE, ZOOM, ZOOM_MAXIM, URL_TILES, ATRIBUCIO_MAPA, MISSATGES
} from "../const/const.js";

export class Mapa {
    #map;
    #latInit;
    #longInit;
    #marcadorUbicacio = null;   // marcador "Estàs aquí" (no s'esborra amb els punts)

    // Configuració inicial: crea el mapa centrat a les coordenades per defecte
    constructor(idContenidor, latInit = LAT_DEFECTE, longInit = LONG_DEFECTE) {
        this.#latInit = latInit;
        this.#longInit = longInit;
        this.#map = L.map(idContenidor).setView([this.#latInit, this.#longInit], ZOOM);
        this.#afegirCapaBase();
    }

    get latInit() {
        return this.#latInit;
    }

    set latInit(valor) {
        this.#latInit = Number(valor);
    }

    get longInit() {
        return this.#longInit;
    }

    set longInit(valor) {
        this.#longInit = Number(valor);
    }

    // Mètode privat: capa de tiles d'OpenStreetMap (només es crida al constructor)
    #afegirCapaBase() {
        L.tileLayer(URL_TILES, {
            maxZoom: ZOOM_MAXIM,
            attribution: ATRIBUCIO_MAPA
        }).addTo(this.#map);
    }

    // Marca la ubicació de l'usuari amb el popup obert "Estàs aquí"
    mostrarUbicacio(latitud, longitud) {
        this.latInit = latitud;
        this.longInit = longitud;
        this.centrar(latitud, longitud);
        if (this.#marcadorUbicacio !== null) {
            this.#map.removeLayer(this.#marcadorUbicacio);
        }
        this.#marcadorUbicacio = L.marker([latitud, longitud])
            .addTo(this.#map)
            .bindPopup(MISSATGES.ESTAS_AQUI)
            .openPopup();
    }

    centrar(latitud, longitud) {
        this.#map.setView([latitud, longitud], ZOOM);
    }

    // Pinta un marcador per cada punt d'interès. En fer-hi clic s'obre un popup
    // amb el nom, la direcció i la puntuació (creat amb createElement).
    afegirPunts(punts) {
        for (const punt of punts) {
            L.marker([punt.latitud, punt.longitud])
                .addTo(this.#map)
                .bindPopup(this.#crearPopup(punt));
        }
    }

    // Esborra tots els marcadors dels punts d'interès (codi de l'annex),
    // però conserva el de la ubicació de l'usuari
    borrarPunts() {
        this.#map.eachLayer((layer) => {
            if (layer instanceof L.Marker && layer !== this.#marcadorUbicacio) {
                this.#map.removeLayer(layer);
            }
        });
    }

    // Contingut del popup d'un punt d'interès
    #crearPopup(punt) {
        const contenidor = document.createElement("div");

        const titol = document.createElement("h3");
        titol.classList.add("popup-titol");
        titol.textContent = punt.nom;

        const direccio = document.createElement("p");
        direccio.classList.add("popup-text", "popup-direccio");
        direccio.textContent = punt.direccio;

        const puntuacio = document.createElement("p");
        puntuacio.classList.add("popup-text");
        puntuacio.textContent = `Puntuació: ${Number.isNaN(punt.puntuacio) ? "-" : punt.puntuacio}`;

        contenidor.append(titol, direccio, puntuacio);
        return contenidor;
    }
}
