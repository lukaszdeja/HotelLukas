import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { wyszukajWolnePokoje } from "../api/pokoje";
import { zarezerwuj } from "../api/rezerwacje";
import { BladApi } from "../api/klient";
import type { WolnyPokoj } from "../types/pokoj";


function liczbaNocy(od: string, doDnia: string) {
    return Math.round((new Date(doDnia).getTime() - new Date(od).getTime()) / 86400000);
}

//komponent strony goscia
export function StronaGoscia() {
    const przekieruj = useNavigate();
    const dzisiaj = new Date().toISOString().slice(0, 10);
    //filtry wyszukiwania - stan
    const [od, setOd] = useState("");
    const [doDnia, setDoDnia] = useState("");
    const [liczbaOsob, setLiczbaOsob] = useState("");
    //wyniki wyszukiwania - stan
    const [pokoje, setPokoje] = useState<WolnyPokoj[] | null>(null);
    const [wybranePokoje, setWybranePokoje] = useState<number[]>([]);
    const [komunikat, setKomunikat] = useState<{ tekst: string; blad: boolean} | null>(null);

    const [szukanyTermin, setSzukanyTermin] = useState<{od: string, doDnia: string} | null>(null);

    async function szukaj(e: FormEvent) {
        e.preventDefault();
        setKomunikat(null);
        setWybranePokoje([]);
        try {
            const wynik = await wyszukajWolnePokoje(od, doDnia, liczbaOsob ? Number(liczbaOsob) : undefined);
            setPokoje(wynik);
            setSzukanyTermin({od, doDnia});
        } catch (err) {
            setPokoje(null);
            setKomunikat({ tekst: err instanceof BladApi ? err.message : "Błąd połączenia z serwerem", blad: true});
        }
    }

    function kliknijPokoj(id: number) {
        setWybranePokoje((poprzednie) => {
            return poprzednie.includes(id) ? poprzednie.filter((p) => p !== id) : [...poprzednie, id]
        });
    }

    async function rezerwuj() {
        if (!szukanyTermin) {
            return;
        }
        try {
            const { id_rezerwacji, koszt } = await zarezerwuj({
                data_od: szukanyTermin.od,
                data_do: szukanyTermin.doDnia,
                pokoje: wybranePokoje
            });
            setKomunikat({ tekst: `Rezerwacja nr ${id_rezerwacji} przyjęta. Koszt: ${koszt} zł.`, blad: false });
            setTimeout(() => przekieruj("/moje-rezerwacje"), 1500);
        } catch (err) {
            setKomunikat({ tekst: err instanceof BladApi ? err.message : "Błąd połączenia z serwerem", blad: true });
        }
    }

    const noce = szukanyTermin ? liczbaNocy(szukanyTermin.od, szukanyTermin.doDnia) : 0;
    const obliczonyKoszt = (pokoje ?? []).filter((p) => wybranePokoje.includes(p.id_pokoju)).reduce(
        (suma, p) => suma + Number(p.cena_za_noc) * noce, 0
    );

    return (
        <>
            <h2>Wyszukaj wolne pokoje</h2>
            <form onSubmit={szukaj} className="formularz">
                <label>Przyjazd <input type="date" min={dzisiaj} value={od}
                    onChange={(e) => setOd(e.target.value)} required /></label>
                <label>Wyjazd <input type="date" min={od || dzisiaj} value={doDnia}
                    onChange={(e) => setDoDnia(e.target.value)} required /></label>
                <label>Liczba osób <input type="number" min="1" max="10" value={liczbaOsob}
                    onChange={(e) => setLiczbaOsob(e.target.value)} placeholder="dowolna" /></label>
                <button type="submit">Szukaj</button>
            </form>
            {komunikat && <p className={komunikat.blad ? "blad" : "sukces"}>{komunikat.tekst}</p>}
            {pokoje && pokoje.length === 0 && <p>Brak wolnych pokoi w tym terminie.</p>}
            {pokoje && pokoje.length > 0 && (
                <>
                    <table>
                        <thead>
                            <tr>
                                <th></th>
                                <th>Pokój</th>
                                <th>Typ</th>
                                <th>Osoby</th>
                                <th>Cena za noc</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pokoje.map((p) => (
                                <tr key={p.id_pokoju}>
                                    <td>
                                        <input type="checkbox" checked={wybranePokoje.includes(p.id_pokoju)}
                                            onChange={() => kliknijPokoj(p.id_pokoju)} />
                                    </td>
                                    <td>{p.numer}</td>
                                    <td>{p.typ}</td>
                                    <td>{p.liczba_osob}</td>
                                    <td>{p.cena_za_noc} zł</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p>
                        Wybrane pokoje: {wybranePokoje.length}, noce: {noce}, obliczony koszt:{" "}
                        <strong>{obliczonyKoszt.toFixed(2)}zł</strong>
                    </p>
                    <button onClick={rezerwuj} disabled={wybranePokoje.length === 0}>Zarezerwuj</button>
                </>
            )}
        </>
    )
}