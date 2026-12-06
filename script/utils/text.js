/* 
   Utilitats de text: funcions genèriques que no depenen de cap classe.
  */

// Passa a minúscules i treu els espais dels extrems: " Museu " -> "museu".
// Serveix per comparar textos sense tenir en compte majúscules i minúscules.
export function minuscules(text) {
    return text.toLowerCase().trim();
}

// Converteix un text a número acceptant la coma decimal: "12,5" -> 12.5
export function textANumero(text) {
    return parseFloat(text.replace(",", "."));
}
