//statusy platnosci
export type StatusPlatnosci = "brak wpłat" | "opłacona częściowo" | "opłacona w całości";

//typ rezerwacja - odwzorowuje tabele z bazy danych (obiekt zwracany z backendu)
export type Rezerwacja = {
    id_rezerwacji: number;
    imie: string;
    nazwisko: string;
    data_utworzenia: string;
    koszt: string;
    wplacono: string;
    do_zaplaty: string;
    status: StatusPlatnosci;
};

//typ mojej rezerwacji
export type MojaRezerwacja = {
    id_rezerwacji: number;
    pokoje: string | null;
    data_od: string | null;
    data_do: string | null;
    koszt: string;
    wplacono: string;
    do_zaplaty: string;
    status: StatusPlatnosci;
};

export type NowaRezerwacja = {
    data_od: string;
    data_do: string;
    pokoje: number[];
};