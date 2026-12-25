//api administratora - zarzadzanie kontami pracownikow
import { zapytanie } from "./klient";
import type { Pracownik, PracownikDane } from "../types/pracownik";

//funkcje laczace z backendem
export const listaPracownikow = () => zapytanie<Pracownik[]>("/pracownicy");
export const utworzPracownika = (dane: PracownikDane) => zapytanie("/pracownicy", {
    method: "POST", body: JSON.stringify(dane)
});
export const edytujPracownika = (id: number, dane: PracownikDane) => zapytanie(`/pracownicy/${id}`, {
    method: "PUT", body: JSON.stringify(dane)
});
export const usunPracownika = (id: number) => zapytanie<null>(`/pracownicy/${id}`, {
    method: "DELETE"
});