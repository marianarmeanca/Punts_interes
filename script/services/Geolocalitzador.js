/* 
   Servei Geolocalitzador: obté la ubicació de l'usuari amb l'API de
   geolocalització del navegador. L'API funciona amb callbacks; aquí
   l'encapsulem en una promesa per poder fer servir await / catch.
    */
export class Geolocalitzador {
    obtenirPosicio() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error("El navegador no suporta la geolocalització"));
                return;
            }
            navigator.geolocation.getCurrentPosition(
                (posicio) => resolve({
                    latitud: posicio.coords.latitude,
                    longitud: posicio.coords.longitude
                }),
                // Error o l'usuari denega el permís
                () => reject(new Error("Error al consultar el geolocalitzador"))
            );
        });
    }
}
