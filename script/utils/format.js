/* 
   Utilitats de format: preus i IVA.
    */
import { MISSATGES } from "../const/const.js";

// Afegeix un percentatge d'IVA a un import: (10, 0.21) -> 12.1
export function ambIva(quantitat, iva) {
    return quantitat * (1 + iva);
}

// Mostra un número amb 2 decimals i coma: (12.1, "€") -> "12,10€"
export function formatarPreu(quantitat, moneda) {
    return `${quantitat.toFixed(2).replace(".", ",")}${moneda}`;
}

// Lògica comuna del mètode preuIva() d'Atraccio i Museu.
//  - Si el preu és 0 -> "Entrada gratuïta"
//  - Si no hi ha IVA del país -> "5,00£ (no IVA)"
//  - Si hi ha IVA del país -> "12,10€ (IVA)"
export function formatarPreuIva(preu, moneda, iva) {
    if (preu === 0) {
        return MISSATGES.ENTRADA_GRATUITA;
    }
    if (iva === undefined) {
        return `${formatarPreu(preu, moneda)} (no IVA)`;
    }
    return `${formatarPreu(ambIva(preu, iva), moneda)} (IVA)`;
}
