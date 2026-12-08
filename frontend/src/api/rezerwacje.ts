import { zapytanie } from "./klient";
import type { Rezerwacja } from "../types/rezerwacja";

export function wczytajRezerwacje() {
    return zapytanie<Rezerwacje[]>("/rezerwacje");
}