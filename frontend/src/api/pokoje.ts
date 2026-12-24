import { zapytanie } from "./klient";
import type { WolnyPokoj, Pokoj } from "../types/pokoj";

//wyszukiwanie wolnych pokoi (GET goscia)
export function wyszukajWolnePokoje(od: string, doDnia: string, liczbaOsob?: number) {
    const parametry = new URLSearchParams({od, do: doDnia});
    if (liczbaOsob) {
        parametry.set("liczba_osob", String(liczbaOsob));
    }
    return zapytanie<WolnyPokoj[]>(`/pokoje/wolne?${parametry}`);
}

//api administratora (modyfikacja pokoi)
export type PokojDane = { numer: string; id_typu: number };
export const listaPokoi = () => zapytanie<Pokoj[]>("/pokoje");
export const utworzPokoj = (dane: PokojDane) => zapytanie("/pokoje", {
    method: "POST", body: JSON.stringify(dane)
});
export const edytujPokoj = (id: number, dane: PokojDane) => zapytanie(`/pokoje/${id}`, {
    method: "PUT", body: JSON.stringify(dane)
});
export const usunPokoj = (id: number) => zapytanie<null>(`/pokoje/${id}`, {
    method: "DELETE"
});