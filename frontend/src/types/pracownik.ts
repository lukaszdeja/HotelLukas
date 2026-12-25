import type { Rola } from "./rola";

//typ odbierany - pracownik (obiekt), do panelu administratora (zarzadzanie pracownikami)
//bez hasla, bo nie wyswietlamy go na froncie
export type Pracownik = {
    id_pracownika: number;
    imie: string;
    nazwisko: string;
    login: string;
    rola: Exclude<Rola, "gość">;
};

//typ wysylany (przy tworzeniu i modyfikacji)
//przeciecie typow & - wszystkie skladowe kazdego z nich w jednym
export type PracownikDane = Omit<Pracownik, "id_pracownika"> & { haslo: string };