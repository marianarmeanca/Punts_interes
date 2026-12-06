/* 
   app.js - Mòdul d'entrada de l'aplicació (type="module").
*/
import { LAT_DEFECTE, LONG_DEFECTE, MISSATGES } from "./const/const.js";
import { PuntInteres } from "./models/PuntInteres.js";
import { LlistaPuntsInteres } from "./models/LlistaPuntsInteres.js";
import { LectorCSV } from "./services/LectorCSV.js";
import { Geolocalitzador } from "./services/Geolocalitzador.js";
import { ApiOpenMeteo } from "./services/ApiOpenMeteo.js";
import { Mapa } from "./ui/Mapa.js";
import { Components } from "./ui/Components.js";

// ---------- 1. Inicialització ----------
const mapa = new Mapa("map");
const components = new Components();
const llista = new LlistaPuntsInteres();
const lector = new LectorCSV();
const geolocalitzador = new Geolocalitzador();

// ---------- Funcions ----------

// Mostra la ubicació de l'usuari; si hi ha error o la denega, la posició per defecte
async function mostrarUbicacio() {
    try {
        const { latitud, longitud } = await geolocalitzador.obtenirPosicio();
        mapa.mostrarUbicacio(latitud, longitud);
    } catch (error) {
        console.log(error.message);
        mapa.mostrarUbicacio(LAT_DEFECTE, LONG_DEFECTE);
    }
}

// Torna a pintar la llista i el mapa segons els filtres actuals.
// La llista original no canvia: filtrar() retorna un array nou.
function actualitzarVista() {
    const filtrats = llista.filtrar(
        components.tipusSeleccionat,
        components.nomFiltre,
        components.ordreSeleccionat
    );
    components.mostrarLlista(filtrats, esborrarPunt);
    mapa.borrarPunts();
    mapa.afegirPunts(filtrats);
    components.mostrarTotal(PuntInteres.obtenirTotalElements());
}

// Esborra un punt per id després de confirmar-ho
function esborrarPunt(id) {
    if (confirm(MISSATGES.CONFIRMAR_ESBORRAR)) {
        llista.esborrar(id);   // elimina de la llista i actualitza el total static
        actualitzarVista();    // elimina el punt del mapa i actualitza el comptador
    }
}

// Neteja la llista, el mapa i la informació de la ciutat
function netejarTot() {
    llista.buidar();
    mapa.borrarPunts();
    components.netejar();
}

// Carrega un fitxer CSV arrossegat a la zona de drop
async function carregarFitxer(fitxer) {
    components.netejarError();

    if (!LectorCSV.esCsv(fitxer)) {
        components.mostrarError(MISSATGES.NO_CSV);
        return;
    }

    try {
        const text = await lector.llegir(fitxer);           // FileReader

        // Un CSV nou substitueix l'anterior. Es neteja ABANS de crear els objectes,
        // perquè cada new suma 1 al comptador static i buidar() el posa a 0.
        netejarTot();

        const punts = lector.convertirAObjectes(text);       // Espai / Atraccio / Museu
        if (punts.length === 0) {
            throw new Error(MISSATGES.FORMAT_INCORRECTE);
        }
        llista.afegir(punts);

        components.omplirTipus(llista.obtenirTipus());      // Set de tipus
        actualitzarVista();

        // Centrem el mapa a la ciutat del primer registre
        const primer = llista.primer;
        mapa.centrar(primer.latitud, primer.longitud);
        components.mostrarCiutat(primer.ciutat, primer.codi);

        carregarInfoCiutat(primer);
    } catch (error) {
        components.mostrarError(error.message);
    }
}

// Consultes a Open-Meteo amb la informació del primer registre del CSV.
// Són independents: si una falla, l'altra es mostra igualment.
function carregarInfoCiutat(primer) {
    ApiOpenMeteo.obtenirHabitants(primer.ciutat)
        .then((poblacio) => components.mostrarPoblacio(poblacio))
        .catch((error) => components.mostrarError(error.message));

    ApiOpenMeteo.obtenirTemps(primer.latitud, primer.longitud)
        .then((temps) => components.mostrarTemps(temps))
        .catch((error) => components.mostrarError(error.message));
}


function registrarEsdeveniments() {
    const dropZone = components.dropZone;

    // dragover: cal preventDefault perquè el navegador permeti el drop
    dropZone.addEventListener("dragover", (event) => {
        event.preventDefault();
        components.activarDropZone();
    });

    dropZone.addEventListener("dragleave", () => components.desactivarDropZone());

    // drop: agafem el primer fitxer i el carreguem
    dropZone.addEventListener("drop", (event) => {
        event.preventDefault();
        components.desactivarDropZone();
        carregarFitxer(event.dataTransfer.files[0]);
    });

    // Filtres: qualsevol canvi torna a aplicar els tres filtres combinats
    components.selectTipus.addEventListener("change", actualitzarVista);
    components.selectOrdenacio.addEventListener("change", actualitzarVista);
    components.filtreNom.addEventListener("input", actualitzarVista);

    components.btnNetejar.addEventListener("click", netejarTot);

    // Si el fitxer es deixa anar fora de la zona, evitem que el navegador l'obri
    document.addEventListener("dragover", (event) => event.preventDefault());
    document.addEventListener("drop", (event) => event.preventDefault());
}


registrarEsdeveniments();
mostrarUbicacio();
