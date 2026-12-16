import { zapytanie } from "./klient";
import type { Uzytkownik } from "../context/AutoryzacjaContext";

//api autoryzacji - frontend
//logowanie gosci
export function logowanieGosc(email: string, haslo: string) {
    return zapytanie<Uzytkownik>("/autoryzacja/logowanie", {
        method: "POST",
        body: JSON.stringify({ email, haslo })
    });
}

//logowanie pracownika
export function logowaniePracownik(login: string, haslo: string) {
    return zapytanie<Uzytkownik>("/autoryzacja/logowanie-pracownika", {
        method: "POST",
        body: JSON.stringify({login, haslo})
    });
}

//typ - dane rejestracji konta goscia
export type DaneRejestracji = {
    imie: string;
    nazwisko: string;
    email: string;
    numer_telefonu: string;
    haslo: string;
};

//POST - rejestracja goscia
export function zarejestruj(dane: DaneRejestracji) {
    return zapytanie<Uzytkownik>("/autoryzacja/rejestracja", {
        method: "POST",
        body: JSON.stringify(dane)
    });
}