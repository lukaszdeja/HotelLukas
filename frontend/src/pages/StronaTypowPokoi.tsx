import { useState, useEffect, useCallback, type FormEvent } from "react";
import { listaTypow, utworzTyp, edytujTyp, usunTyp, type TypPokojuDane } from "../api/typyPokoi";
import { BladApi } from "../api/klient";
import type { TypPokoju } from "../types/pokoj";

//komponent - strona administratora (typy pokoi)
export function StronaTypowPokoi() {
    //stan aplikacji - zaczytane typy, formularz, aktualnie edytowany pokoj, komunikaty
    const [typy, setTypy] = useState<TypPokoju[]>([]);
    const [formularz, setFormularz] = useState<TypPokojuDane>({
        nazwa: "", cena_za_noc: "", liczba_osob: 1
    });
    const [edytowanyTyp, setEdytowanyTyp] = useState<number | null>(null);
    const [komunikat, setKomunikat] = useState<{tekst: string; blad: boolean} | null>(null);
    
    //uzywamy callbacku poniewaz funkcja bedzie wywolywana w kilku miejscach, nie tylko w useEffect
    //musi byc callback a nie normalna funkcja, poniewaz useEffect uruchamialby sie w nieskonczonosc, gdyby
    //nie callback ktory sprawia ze wczytaj to zawsze ta sama funkcja (referencja)
    const wczytaj = useCallback(async () => {
        try {
            setTypy(await listaTypow());
        } catch (err) {
            console.error(err);
            setKomunikat({ tekst: "Nie udalo sie wczytac typow pokoi", blad: true });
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
            if (edytowanyTyp === null) {
                await utworzTyp(formularz);
            } else {
                await edytujTyp(edytowanyTyp, formularz);
            }
            setKomunikat({ tekst: edytowanyTyp === null ? "Utworzono typ pokoju" : "Zaktualizowano typ pokoju", blad: false});
            //czyscimy stan po zapisaniu (formularz)
            wyczysc();
            wczytaj();
        } catch (err) {
            wyswietlBlad(err);
        }
    }
    //pomocnicza funkcja ktora czysci stan formularza oraz modyfikowanego typu (do anulowania)
    function wyczysc() {
        setFormularz({nazwa: "", cena_za_noc: "", liczba_osob: 1});
        setEdytowanyTyp(null);
    }
    //edycja stanu modyfikowany typ i formularz (do aktualizacji typu pokoju)
    function edytuj(t: TypPokoju) {
        setEdytowanyTyp(t.id_typu);
        setFormularz({nazwa: t.nazwa, cena_za_noc: t.cena_za_noc, liczba_osob: t.liczba_osob});
    }
    //usuwanie typu pokoju
    async function usun(t: TypPokoju) {
        //potwierdzenie
        if (!window.confirm(`Usunąć typ: ${t.nazwa}?`)) {
            return;
        }
        try {
            await usunTyp(t.id_typu);
            setKomunikat({ tekst: "Usunięto typ pokoju", blad: false });
            wczytaj();
        } catch (err) {
            wyswietlBlad(err);
        }
    }

    return (
        <>
            <h2>Typy pokoi i ich ceny</h2>
            <form onSubmit={wyslij} className="formularz">
                <input placeholder="Nazwa" value={formularz.nazwa} required
                onChange={(e) => setFormularz({ ...formularz, nazwa: e.target.value})} />
                <input type="number" step="0.01" placeholder="Cena za noc" value={formularz.cena_za_noc} 
                required onChange={(e) => setFormularz({ ...formularz, cena_za_noc: e.target.value})} />
                <input type="number" placeholder="Liczba osób" value={formularz.liczba_osob} required 
                onChange={(e) => setFormularz({ ...formularz, liczba_osob: Number(e.target.value)})} />
                <button type="submit">
                    {edytowanyTyp === null ? "Utwórz typ" : "Zapisz zmiany"}
                </button>
                {edytowanyTyp !== null && <button type="button" onClick={wyczysc}>Anuluj</button>}
            </form>

            {komunikat && <p className={komunikat.blad ? "blad" : "sukces"}>{komunikat.tekst}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Nr</th><th>Nazwa</th><th>Cena za noc</th><th>Liczba osób</th><th></th>
                    </tr>
                </thead>
                <tbody>
                    {typy.map((t) => (
                        <tr key={t.id_typu}>
                            <td>{t.id_typu}</td>
                            <td>{t.nazwa}</td>
                            <td>{t.cena_za_noc} zł</td>
                            <td>{t.liczba_osob}</td>
                            <td>
                                <button onClick={() => edytuj(t)}>Edytuj</button>{" "}
                                <button onClick={() => usun(t)}>Usuń</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}