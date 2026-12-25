import { useState, useEffect, useCallback, type FormEvent } from "react";
import { listaPokoi, utworzPokoj, edytujPokoj, usunPokoj, type PokojDane } from "../api/pokoje";
import { listaTypow } from "../api/typyPokoi";
import { BladApi } from "../api/klient";
import type { Pokoj, TypPokoju } from "../types/pokoj";

//komponent - strona administratora (pokoje)
export function StronaPokoi() {
    //stan aplikacji - zaczytane typy, pokoje, formularz, aktualnie edytowany pokoj, komunikaty
    const [pokoje, setPokoje] = useState<Pokoj[]>([]);
    const [typy, setTypy] = useState<TypPokoju[]>([]);
    const [formularz, setFormularz] = useState<PokojDane>({
        numer: "", id_typu: 0
    });
    const [edytowanyPokoj, setEdytowanyPokoj] = useState<number | null>(null);
    const [komunikat, setKomunikat] = useState<{tekst: string; blad: boolean} | null>(null);
    
    //uzywamy callbacku poniewaz funkcja bedzie wywolywana w kilku miejscach, nie tylko w useEffect
    //musi byc callback a nie normalna funkcja, poniewaz useEffect uruchamialby sie w nieskonczonosc, gdyby
    //nie callback ktory sprawia ze wczytaj to zawsze ta sama funkcja (referencja)
    const wczytaj = useCallback(async () => {
        try {
            //Promise.all - czeka tylko na czas dluzszego wywolania a nie sume czasow dwoch await
            const [p, t] = await Promise.all([listaPokoi(), listaTypow()]);
            setPokoje(p);
            setTypy(t);     
        } catch (err) {
            console.error(err);
            setKomunikat({ tekst: "Nie udalo sie wczytac pokoi", blad: true });
        }
    }, []);

    //po zaladowaniu strony wczytujemy
    useEffect(() => { wczytaj(); }, [wczytaj]);

    function wyswietlBlad(err: unknown) {
        console.error(err);
        setKomunikat({ tekst: err instanceof BladApi ? err.message : "Błąd połączenia z serwerem", blad: true});
    }
    //przeslanie formularza
    async function wyslij(e: FormEvent) {
        e.preventDefault();
        try {
            if (edytowanyPokoj === null) {
                await utworzPokoj(formularz);
            } else {
                await edytujPokoj(edytowanyPokoj, formularz);
            }
            setKomunikat({ tekst: edytowanyPokoj === null ? "Utworzono pokój" : "Zaktualizowano pokój", blad: false});
            //czyscimy stan po zapisaniu (formularz)
            wyczysc();
            wczytaj();
        } catch (err) {
            wyswietlBlad(err);
        }
    }
    //pomocnicza funkcja ktora czysci stan formularza oraz modyfikowanego pokoju (do anulowania)
    function wyczysc() {
        setFormularz({numer: "", id_typu: 0});
        setEdytowanyPokoj(null);
    }
    //edycja stanu modyfikowany typ i formularz (do aktualizacji pokoju)
    function edytuj(p: Pokoj) {
        setEdytowanyPokoj(p.id_pokoju);
        setFormularz({ numer: p.numer, id_typu: p.id_typu });
    }
    //usuwanie pokoju
    async function usun(p: Pokoj) {
        //potwierdzenie
        if (!window.confirm(`Usunąć pokój: ${p.numer}?`)) {
            return;
        }
        try {
            await usunPokoj(p.id_pokoju);
            setKomunikat({ tekst: "Usunięto pokój", blad: false });
            wczytaj();
        } catch (err) {
            wyswietlBlad(err);
        }
    }

    return (
        <>
            <h2>Pokoje</h2>
            <form onSubmit={wyslij} className="formularz">
                <input placeholder="Numer pokoju" value={formularz.numer} required
                onChange={(e) => setFormularz({ ...formularz, numer: e.target.value})} />
                <select value={formularz.id_typu} required onChange={(e) => setFormularz(
                    { ...formularz, id_typu: Number(e.target.value) })}>
                    <option value="">Typ pokoju</option>
                    {typy.map((t) => (
                        <option key={t.id_typu} value={t.id_typu}>
                            {t.nazwa} ({t.cena_za_noc} zł, {t.liczba_osob} os.)
                        </option>
                    ))}
                </select>
                <button type="submit">
                    {edytowanyPokoj === null ? "Utwórz pokój" : "Zapisz zmiany"}
                </button>
                {edytowanyPokoj !== null && <button type="button" onClick={wyczysc}>Anuluj</button>}
            </form>

            {komunikat && <p className={komunikat.blad ? "blad" : "sukces"}>{komunikat.tekst}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Numer</th>
                        <th>Typ pokoju</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {pokoje.map((p) => (
                        <tr key={p.id_pokoju}>
                            <td>{p.numer}</td>
                            <td>{p.typ}</td>
                            <td>
                                <button onClick={() => edytuj(p)}>Edytuj</button>{" "}
                                <button onClick={() => usun(p)}>Usuń</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}