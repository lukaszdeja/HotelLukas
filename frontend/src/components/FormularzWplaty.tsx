import { useState, type FormEvent } from "react";
import { zaksiegujWplate } from "../api/platnosc";
import { BladApi } from "../api/klient";
import type { Rezerwacja } from "../types/rezerwacja";
import type { RodzajWplaty } from "../types/platnosc";

//formularz nie pobiera rezerwacji tylko otrzymuje je od rodzica
type Props = {
    rezerwacje: Rezerwacja[];
    poZaksiegowaniu: () => void;
};

//komponent formularza wpłaty
export function FormularzWplaty({ rezerwacje, poZaksiegowaniu} : Props) {
    //pola formularza przechowujemy jako stan
    const [idRezerwacji, setIdRezerwacji] = useState("");
    const [kwota, setKwota] = useState("");
    const [rodzaj, setRodzaj] = useState<RodzajWplaty>("zaliczka");
    const [komunikat, setKomunikat] = useState<{tekst: string; blad: boolean} | null>(null);
    //do zablokowania wysłania dwóch żądań na raz
    const [wysylanie, setWysylanie] = useState(false);

    //odrzucamy opłacone rezerwacje
    const nieoplacone = rezerwacje.filter((r) => Number(r.do_zaplaty) > 0);

    //funkcja przesyłająca żadanie zaksięgowania wpłaty na backend
    async function ksieguj(e: FormEvent) {
        e.preventDefault();
        setWysylanie(true);
        try {
            const { id_platnosci } = await zaksiegujWplate({
                id_rezerwacji: Number(idRezerwacji),
                kwota,
                rodzaj
            });
            setKomunikat({ tekst: `Zaksięgowano wpłatę nr ${id_platnosci}.`, blad: false});
            setKwota("");
            poZaksiegowaniu();
        } catch (err) {
            const tekst = err instanceof BladApi ? err.message + (err.podpowiedz ? ` ${err.podpowiedz}` : "") : "Błąd połaczenia z serwerem";
            setKomunikat({tekst, blad: true});
        } finally {
            setWysylanie(false);
        }
    }

    return (
        <form onSubmit={ksieguj} className="formularz">
            <select value={idRezerwacji} onChange={(e) => setIdRezerwacji(e.target.value)} required>
                <option value="">Wybierz rezerwację</option>
                {nieoplacone.map((r) => (
                    <option key={r.id_rezerwacji} value={r.id_rezerwacji}>
                    nr {r.id_rezerwacji}: {r.imie} {r.nazwisko} (do zapłaty {r.do_zaplaty} zł)
                    </option>
                ))}
            </select>
            <input type="number" step="0.01" min="0.01" placeholder="Kwota"
            value={kwota} onChange={(e) => setKwota(e.target.value)} required/>
            <select value={rodzaj} onChange={(e) => setRodzaj(e.target.value as RodzajWplaty)}>
                <option value="zaliczka">zaliczka</option>
                <option value="doplata">dopłata</option>
            </select>
            <button type="submit" disabled={wysylanie}>
                {wysylanie ? "Księgowanie" : "Zaksięguj wpłatę"}
            </button>
            {komunikat && (
                <p className={komunikat.blad ? "blad" : "sukces"}>{komunikat.tekst}</p>
            )}
        </form>
    )
}