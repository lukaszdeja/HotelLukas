//typ zwracany z endpointu wolne pokoje (dla goscia)
export type WolnyPokoj = {
    id_pokoju: number;
    numer: string;
    typ: string;
    liczba_osob: number;
    cena_za_noc: string;
};

//typ zwracany z endpointu administratora (do edycji)
export type Pokoj = {
    id_pokoju: number;
    numer: string;
    id_typu: number;
    typ: string;
}

//administrator
export type TypPokoju = {
    id_typu: number;
    nazwa: string;
    cena_za_noc: string;
    liczba_osob: number;
}