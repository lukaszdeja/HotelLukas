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
export function logowaniePracownik(email: string, haslo: string) {
    return zapytanie<Uzytkownik>("/autoryzacja/logowanie-pracownik", {
        method: "POST",
        body: JSON.stringify({login, haslo})
    });
}

//typ - dane rejestracji konta goscia
export type DaneRejestracji = {
    imie: string;
    nazwisko: string;
    email: string;
    numerTelefonu: string;
    haslo: string;
};

//POST - rejestracja goscia
export function zarejestruj(dane: DaneRejestracji) {
    return zapytanie<Uzytkownik>("/autoryzacja/rejestracja", {
        method: "POST",
        body: JSON.stringify(dane)
    });
}