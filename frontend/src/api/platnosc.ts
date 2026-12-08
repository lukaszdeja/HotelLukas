import { zapytanie } from "./klient";
import type { Wplata } from "../types/platnosc";

export function zaksiegujWplate(wplata: Wplata) {
    return zapytanie<{id_platnosci : number}>("/platnosci", {
        method: "POST",
        body: JSON.stringify(wplata)
    });
}