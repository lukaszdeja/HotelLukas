//typy z bazy dla płatności
export type RodzajWplaty = "zaliczka" | "doplata";

export type Wplata = {
    id_rezerwacji: number;
    kwota: string;
    rodzaj: RodzajWplaty;
};