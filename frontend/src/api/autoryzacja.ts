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