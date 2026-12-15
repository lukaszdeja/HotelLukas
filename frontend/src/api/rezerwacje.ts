import { zapytanie } from "./klient";
import type { MojaRezerwacja, NowaRezerwacja, Rezerwacja } from "../types/rezerwacja";

//recepcjonista- GET
export function wczytajRezerwacje() {
    return zapytanie<Rezerwacja[]>("/rezerwacje");
}

//gosc - GET
export function wczytajMojeRezerwacje() {
    return zapytanie<MojaRezerwacja[]>("/rezerwacje/moje");
}

//gosc - POST (zarezerwowanie)
export function zarezerwuj(rezerwacja: NowaRezerwacja) {
    return zapytanie<{id_rezerwacji: number; koszt: string}>("/rezerwacje", {
        method: "POST",
        body: JSON.stringify(rezerwacja)
    });
}