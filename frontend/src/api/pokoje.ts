import { zapytanie } from "./klient";
import type { WolnyPokoj } from "../types/pokoj";

//wyszukiwanie wolnych pokoi (GET goscia)
export function wyszukajWolnePokoje(od: string, doDnia: string, liczbaOsob?: number) {
    const parametry = new URLSearchParams({od, do: doDnia});
    if (liczbaOsob) {
        parametry.set("liczba_osob", String(liczbaOsob));
    }
    return zapytanie<WolnyPokoj[]>(`/pokoje/wolne?${parametry}`);
}