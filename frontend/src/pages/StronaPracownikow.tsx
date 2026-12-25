import { useState, useEffect, useCallback, type FormEvent } from "react";
import { listaPracownikow, utworzPracownika, edytujPracownika, usunPracownika } from "../api/pracownicy";
import { BladApi } from "../api/klient";
import type { Pracownik, PracownikDane } from "../types/pracownik";

//komponent - strona administratora (zarządzanie kontami pracownikow)
export function StronaPracownikow() {
    //stan aplikacji - zaczytani pracownicy, formularz, aktualnie edytowany pracownik, komunikaty
    const [pracownicy, setPracownicy] = useState<Pracownik[]>([]);
    const [formularz, setFormularz] = useState<PracownikDane>({
        imie: "", nazwisko: "", login: "", haslo: "", rola: "recepcjonista"
    });
    const [edytowanyPracownik, setEdytowanyPracownik] = useState<number | null>(null);
    const [komunikat, setKomunikat] = useState<{tekst: string; blad: boolean} | null>(null);
    
    //uzywamy callbacku poniewaz funkcja bedzie wywolywana w kilku miejscach, nie tylko w useEffect
    //musi byc callback a nie normalna funkcja, poniewaz useEffect uruchamialby sie w nieskonczonosc, gdyby
    //nie callback ktory sprawia ze wczytaj to zawsze ta sama funkcja (referencja)
    const wczytaj = useCallback(async () => {
        try {
           setPracownicy(await listaPracownikow());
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
            if (edytowanyPracownik === null) {
                await utworzPracownika(formularz);
            } else {
                await edytujPracownika(edytowanyPracownik, formularz);
            }
            setKomunikat({ tekst: edytowanyPracownik === null ? "Utworzono konto pracownika" : "Zaktualizowano konto pracownika", blad: false});
            //czyscimy stan po zapisaniu (formularz)
            wyczysc();
            wczytaj();
        } catch (err) {
            wyswietlBlad(err);
        }
    }
    //pomocnicza funkcja ktora czysci stan formularza oraz modyfikowanego pracownika (do anulowania)
    function wyczysc() {
        setFormularz({imie: "", nazwisko: "", login: "", haslo: "", rola: "recepcjonista"});
        setEdytowanyPracownik(null);
    }
    //edycja stanu modyfikowany typ i formularz (do aktualizacji pracownika)
    function edytuj(p: Pracownik) {
        setEdytowanyPracownik(p.id_pracownika);
        setFormularz({ imie: p.imie, nazwisko: p.nazwisko, login: p.login, haslo: "", rola: p.rola });
    }
    //usuwanie pokoju
    async function usun(p: Pracownik) {
        //potwierdzenie
        if (!window.confirm(`Czy na pewno chcesz usunąć pracownika: ${p.imie} ${p.nazwisko} - ${p.login}?`)) {
            return;
        }
        try {
            await usunPracownika(p.id_pracownika);
            setKomunikat({ tekst: "Usunięto konto pracownika", blad: false });
            wczytaj();
        } catch (err) {
            wyswietlBlad(err);
        }
    }

    return (
        <>
            <h2>Pracownicy</h2>
            <form onSubmit={wyslij} className="formularz">
                <input placeholder="Imię" value={formularz.imie} required
                onChange={(e) => setFormularz({ ...formularz, imie: e.target.value})} />
                <input placeholder="Nazwisko" value={formularz.nazwisko} required
                onChange={(e) => setFormularz({ ...formularz, nazwisko: e.target.value})} />
                <input placeholder="Login" value={formularz.login} required
                onChange={(e) => setFormularz({ ...formularz, login: e.target.value})} />
                <input type="password" value={formularz.haslo} required={edytowanyPracownik === null}
                placeholder={edytowanyPracownik === null ? "Hasło (min. 8 znaków)" : "Ewentualne nowe hasło (puste = bez zmian)"}
                onChange={(e) => setFormularz({ ...formularz, haslo: e.target.value})} />
                <select value={formularz.rola} onChange={(e) => setFormularz(
                    { ...formularz, rola: e.target.value as Pracownik["rola"] })}>
                    <option value="recepcjonista">recepcjonista</option>
                    <option value="administrator">administrator</option>
                </select>
                <button type="submit">
                    {edytowanyPracownik === null ? "Utwórz konto" : "Zapisz zmiany"}
                </button>
                {edytowanyPracownik !== null && <button type="button" onClick={wyczysc}>Anuluj</button>}
            </form>

            {komunikat && <p className={komunikat.blad ? "blad" : "sukces"}>{komunikat.tekst}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Imię</th>
                        <th>Nazwisko</th>
                        <th>Login</th>
                        <th>Rola</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {pracownicy.map((p) => (
                        <tr key={p.id_pracownika}>
                            <td>{p.imie}</td>
                            <td>{p.nazwisko}</td>
                            <td>{p.login}</td>
                            <td>{p.rola}</td>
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