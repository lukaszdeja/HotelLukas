//typ rezerwacja - odwzorowuje tabele z bazy danych (obiekt zwracany z backendu)
export type Rezerwacja = {
    id_rezerwacji: number;
    imie: string;
    nazwisko: string;
    data_utworzenia: string;
    koszt: string;
    wplacono: string;
    do_zaplaty: string;
    status: "brak wpłat" | "opłacona częściowo" | "opłacona w całości";
};