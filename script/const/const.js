/* 
   Fitxer de constants de l'aplicació.
*/

// ---------- Mapa ----------
// Coordenades per defecte (si la geolocalització falla o l'usuari la denega)
export const LAT_DEFECTE = 41.3874;
export const LONG_DEFECTE = 2.1686;
export const ZOOM = 12;
export const ZOOM_MAXIM = 19;
export const URL_TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
export const ATRIBUCIO_MAPA = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

// ---------- IVA per codi de país ----------
// Si el codi del país no hi és, el preu es mostra sense IVA.
// Per aplicar l'IVA a un país nou, n'hi ha prou d'afegir-ne el codi aquí.
export const IVA = {
    ESP: 0.21,
    GB: 0.20
};

// ---------- APIs Open-Meteo ----------
export const URL_GEOCODING = "https://geocoding-api.open-meteo.com/v1/search";
export const URL_TEMPS = "https://api.open-meteo.com/v1/forecast";

// ---------- Banderes ----------
// Imatge de la bandera a partir del codi del país de 2 lletres en minúscules
export const URL_BANDERA = "https://flagcdn.com/w40/";

// El camp codi del CSV es tradueix al codi que fa servir la URL de la bandera
export const CODIS_BANDERA = {
    ESP: "es",
    GB: "gb"
};

// ---------- CSV ----------
export const EXTENSIO_CSV = ".csv";
export const SEPARADOR_CSV = ";";

// Columnes que ha de tenir el CSV, en aquest ordre
export const COLUMNES_CSV = [
    "pais", "codi", "ciutat", "tipus", "nom", "direcció", "latitud", "longitud",
    "horaris", "preu", "descripcio", "puntuacio", "edat", "moneda"
];

// ---------- Tipus de punts d'interès (en minúscules) ----------
export const TIPUS = {
    ESPAI: "espai",
    ATRACCIO: "atraccio",
    MUSEU: "museu"
};

// Valor de l'opció "Tots" del desplegable de tipus
export const TIPUS_TOTS = "tots";

// Ordenació
export const ORDRE = {
    ASC: "asc",
    DESC: "desc"
};

// Edat a partir de la qual una atracció ja no és apta per a tots els públics
export const EDAT_ADULTA = 18;

// ---------- Missatges per pantalla ----------
export const MISSATGES = {
    BUIT: "No hi ha informació a mostrar",
    NO_CSV: "El fitxer no és csv",
    FORMAT_INCORRECTE: "El fitxer CSV no té el format correcte",
    ERROR_LECTURA: "Error durant la càrrega del fitxer",
    CONFIRMAR_ESBORRAR: "Estàs segur que vols eliminar el punt d'interès?",
    ESTAS_AQUI: "Estàs aquí",
    ENTRADA_GRATUITA: "Entrada gratuïta",
    TOTS_PUBLICS: "Per a tots els públics",
    MAJORS_EDAT: "Només majors d'edat"
};
