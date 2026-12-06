/* 
   Servei ApiOpenMeteo: les dues consultes asíncrones amb fetch.
     1. Geocoding -> nombre d'habitants (population) de la ciutat
     2. Forecast  -> temps actual (current_weather) a unes coordenades
*/
import { URL_GEOCODING, URL_TEMPS } from "../const/const.js";

export class ApiOpenMeteo {

    // Retorna el nombre d'habitants de la ciutat
    static async obtenirHabitants(ciutat) {
        const url = `${URL_GEOCODING}?name=${encodeURIComponent(ciutat)}&count=1`;
        try {
            const resposta = await fetch(url);
            if (!resposta.ok) {
                // Error HTTP: el convertim en error perquè vagi al catch
                throw new Error(`Error ${resposta.status} en la consulta d'habitants`);
            }
            const dades = await resposta.json();

            // results és un array; amb count=1 només n'hi ha un
            if (!dades.results || dades.results.length === 0) {
                throw new Error(`No s'ha trobat la ciutat ${ciutat}`);
            }
            return dades.results[0].population;
        } catch (error) {
            console.error(error.message);
            // Es torna a llançar perquè qui crida pugui mostrar el missatge per pantalla
            throw error;
        }
    }

    // Retorna l'objecte current_weather: { temperature, windspeed, weathercode, ... }
    static async obtenirTemps(latitud, longitud) {
        const url = `${URL_TEMPS}?latitude=${latitud}&longitude=${longitud}&current_weather=true`;
        try {
            const resposta = await fetch(url);
            if (!resposta.ok) {
                throw new Error(`Error ${resposta.status} en la consulta del temps`);
            }
            const dades = await resposta.json();
            if (!dades.current_weather) {
                throw new Error("La resposta no conté current_weather");
            }
            return dades.current_weather;
        } catch (error) {
            console.error(error.message);
            throw error;
        }
    }
}
