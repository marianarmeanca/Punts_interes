import { LAT_DEFECTE, LONG_DEFECTE, ZOOM } from "./const/const.js";

const map = L.map('map').setView([LAT_DEFECTE, LONG_DEFECTE], ZOOM);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);


const marcarUbicacio = (lat, long) => {
    map.setView([lat, long], ZOOM);
    L.marker([lat, long]).addTo(map).bindPopup('Estàs aquí').openPopup();
};


navigator.geolocation.getCurrentPosition(
    (position) => marcarUbicacio(position.coords.latitude, position.coords.longitude),
    () => {
        console.log('Error al consultar el geolocalitzador');
        marcarUbicacio(LAT_DEFECTE, LONG_DEFECTE);
    }
);

const dropZone = document.querySelector("#drop-zone");

dropZone.addEventListener("dragover", function(event){
    event.preventDefault();
    console.log("arrastrar");
});

dropZone.addEventListener("drop", function(event){
    event.preventDefault();
    const fitxers = event.dataTransfer.files;
    loadFiles(fitxers);
});

const loadFiles = function(fitxers){
    const file = fitxers[0];
    if(file){
        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target.result;
            const linies = text.trim().split("\n");
            for(let fila of linies){
                const dades = fila.split(";");
                console.log(dades);
            }
        };

        reader.onerror = (error) => console.log("Error durant la carga del fitxer");
        reader.readAsText(file, "UTF-8");
    }
};