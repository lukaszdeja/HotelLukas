import { useCallback, useEffect, useState } from "react";
import { wczytajRezerwacje } from "../api/rezerwacje";
import type { Rezerwacja } from "../types/rezerwacja";
import { FormularzWplaty } from "../components/FormularzWplaty";
import { TabelaRezerwacji } from "../components/TabelaRezerwacji";

//strona dla recepcjonistów
export function RecepcjaStrona() {
    //rezerwacje i bledy jako stan strony
    const [rezerwacje, setRezerwacje] = useState<Rezerwacja[]>([]);
    const [blad, setBlad] = useState("");

    //uzywamy useCallback zeby zapamietac funkcje pomiedzy wywolaniami (przeladowaniami)
    //komponentu, aby ograniczyc liczbe wysylanych żądań
    const pobierz = useCallback(async () => {
        try {
            setRezerwacje(await wczytajRezerwacje());
            setBlad("");
        } catch {
            setBlad("Nie udało się zaczytać rezerwacji");
        }
    }, []);

    //po zaladowaniu strony wywolujemy callback wczytaj
    useEffect(() => {
        pobierz();
    }, [pobierz]);

    return (
        <>
            <h2>Księgowanie wpłat</h2>
            <FormularzWplaty rezerwacje={rezerwacje} poZaksiegowaniu={pobierz} />
            <h2>Rezerwacje ze statusem płatności</h2>
            {blad ? <p className="blad">{blad}</p> : <TabelaRezerwacji rezerwacje={rezerwacje} />}
        </>
    );
}