//api administratora - typy pokoi
import { zapytanie } from "./klient";
import type { TypPokoju } from "../types/pokoj";

//w api pomijamy id typu dlatego ze jest ono automatycznie nadawane przez bazę danych
export type TypPokojuDane = Omit<TypPokoju, "id_typu">;

export const listaTypow = () => zapytanie<TypPokoju[]>("/typy-pokoi");

export const utworzTyp = (dane: TypPokojuDane) => zapytanie<TypPokoju>("/typy-pokoi", {
    method: "POST", body: JSON.stringify(dane)
});

export const edytujTyp = (id: number, dane: TypPokojuDane) => zapytanie<TypPokoju>(
    `/typy-pokoi/${id}`, { method: "PUT", body: JSON.stringify(dane)}
);

export const usunTyp = (id: number) => zapytanie<null>(`/typy-pokoi/${id}`, { method: "DELETE" });