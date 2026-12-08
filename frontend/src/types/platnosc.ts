//typy z bazy dla płatności
export type RodzajWplaty = "zaliczka" | "dopłata";

export type Wplata = {
    id_rezerwacji: number;
    kwota: string;
    rodzaj: RodzajWplaty;
};