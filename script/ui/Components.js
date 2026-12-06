/* 
   Classe Components: tot el codi de la part visual (DOM) de la
   llista, els filtres, el comptador, la informació de la ciutat i
   els missatges. */
import { MISSATGES, TIPUS_TOTS, URL_BANDERA, CODIS_BANDERA } from "../const/const.js";
import { minuscules } from "../utils/text.js";

export class Components {
    #llista = document.querySelector("#llista-punts");
    #total = document.querySelector("#total-elements");
    #selectTipus = document.querySelector("#select-tipus");
    #selectOrdenacio = document.querySelector("#select-ordenacio");
    #filtreNom = document.querySelector("#filtre-nom");
    #btnNetejar = document.querySelector("#btn-netejar");
    #dropZone = document.querySelector("#drop-zone");
    #missatgeError = document.querySelector("#missatge-error");
    #infoBandera = document.querySelector("#info-bandera");
    #infoPoblacio = document.querySelector("#info-poblacio");
    #infoTemps = document.querySelector("#info-temps");

    // Getters dels elements on app.js registra els esdeveniments
    get selectTipus() {
        return this.#selectTipus;
    }

    get selectOrdenacio() {
        return this.#selectOrdenacio;
    }

    get filtreNom() {
        return this.#filtreNom;
    }

    get btnNetejar() {
        return this.#btnNetejar;
    }

    get dropZone() {
        return this.#dropZone;
    }

    // Valors actuals dels tres filtres
    get tipusSeleccionat() {
        if (this.#selectTipus.value === "") {
            return TIPUS_TOTS;
        }
        return this.#selectTipus.value;
    }

    get ordreSeleccionat() {
        return this.#selectOrdenacio.value;
    }

    get nomFiltre() {
        return this.#filtreNom.value;
    }

    // ---------- Llista ----------
    // Pinta la llista de punts. onEsborrar(id) es crida en prémer "delete".
    mostrarLlista(punts, onEsborrar) {
        if (punts.length === 0) {
            const buit = document.createElement("p");
            buit.classList.add("missatge-buit");
            buit.textContent = MISSATGES.BUIT;
            this.#llista.replaceChildren(buit);
            return;
        }

        const elements = punts.map((punt) => this.#crearElementPunt(punt, onEsborrar));
        this.#llista.replaceChildren(...elements);
    }

    // Un element de la llista. El color depèn del tipus (classe punt-espai, punt-atraccio, punt-museu)
    #crearElementPunt(punt, onEsborrar) {
        const element = document.createElement("div");
        element.classList.add("punt", `punt-${minuscules(punt.tipus)}`);

        const contingut = document.createElement("div");
        contingut.classList.add("punt-contingut");

        const nom = document.createElement("p");
        nom.classList.add("punt-nom");
        nom.textContent = punt.nom;
        contingut.append(nom);

        // Cada classe (Espai, Atraccio, Museu) decideix quines línies de detall té (polimorfisme)
        for (const text of punt.detallLlista()) {
            const detall = document.createElement("p");
            detall.classList.add("punt-detall");
            detall.textContent = text;
            contingut.append(detall);
        }

        const boto = document.createElement("button");
        boto.type = "button";
        boto.classList.add("btn-delete");
        boto.textContent = "delete";
        boto.addEventListener("click", () => onEsborrar(punt.id));

        element.append(contingut, boto);
        return element;
    }

    mostrarTotal(total) {
        this.#total.textContent = total;
    }

    // ---------- Desplegable de tipus ----------
    // Omple el desplegable amb "Tots" + els tipus del Set
    omplirTipus(tipusSet) {
        const opcions = [this.#crearOpcio(TIPUS_TOTS, "Tots")];
        for (const tipus of tipusSet) {
            opcions.push(this.#crearOpcio(tipus, tipus));
        }
        this.#selectTipus.replaceChildren(...opcions);
    }

    #crearOpcio(valor, text) {
        const opcio = document.createElement("option");
        opcio.value = valor;
        opcio.textContent = text;
        return opcio;
    }

    // ---------- Informació de la ciutat ----------
    // Bandera (a partir del camp codi) i nom de la ciutat
    mostrarCiutat(ciutat, codi) {
        const nom = document.createElement("span");
        nom.textContent = ciutat;

        const codiBandera = CODIS_BANDERA[codi];
        if (codiBandera === undefined) {
            this.#infoBandera.replaceChildren(nom);
            return;
        }

        const bandera = document.createElement("img");
        bandera.src = `${URL_BANDERA}${codiBandera}.png`;
        bandera.alt = `Bandera ${codi}`;
        this.#infoBandera.replaceChildren(bandera, nom);
    }

    mostrarPoblacio(poblacio) {
        this.#infoPoblacio.textContent = `Habitants: ${poblacio}`;
    }

    mostrarTemps(temps) {
        this.#infoTemps.textContent = `Temperatura: ${temps.temperature} °C | Vent: ${temps.windspeed} km/h`;
    }

    // ---------- Missatges ----------
    mostrarError(missatge) {
        this.#missatgeError.textContent = missatge;
    }

    netejarError() {
        this.#missatgeError.textContent = "";
    }

    // Afegeix / treu l'estil de la zona d'arrossegar mentre s'hi passa un fitxer
    activarDropZone() {
        this.#dropZone.classList.add("drop-actiu");
    }

    desactivarDropZone() {
        this.#dropZone.classList.remove("drop-actiu");
    }

    // ---------- Netejar tot ----------
    // Torna la pantalla a l'estat inicial
    netejar() {
        this.mostrarLlista([], null);
        this.mostrarTotal(0);
        this.#selectTipus.replaceChildren();
        this.#filtreNom.value = "";
        this.#infoBandera.replaceChildren();
        this.#infoPoblacio.textContent = "";
        this.#infoTemps.textContent = "";
        this.netejarError();
    }
}
