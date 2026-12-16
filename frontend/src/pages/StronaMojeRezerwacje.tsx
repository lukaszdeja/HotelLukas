import { useEffect, useState } from "react";
import { wczytajMojeRezerwacje } from "../api/rezerwacje";
import type { MojaRezerwacja } from "../types/rezerwacja";

//komponent strony aktualnych rezerwacji goscia
export function StronaMojeRezerwacje() {
    const [rezerwacje, setRezerwacje] = useState<MojaRezerwacja[] | null>(null);
    const [blad, setBlad] = useState("");

    useEffect(() => {
        wczytajMojeRezerwacje().then(setRezerwacje).catch(
            () => setBlad("Nie udało się wczytać rezerwacji.");
        )
    }, []);

    if (blad) {
        return <p className="blad">{blad}</p>
    }

    if (!rezerwacje) {
        return <p>Wczytywanie rezerwacji</p>
    }

    if (rezerwacje.length === 0) {
        return <p>Nie złożyłeś jeszcze żadnej rezerwacji</p>
    }

    return (
        <>
            <h2>Moje rezerwacje</h2>
            <table>
                <thead>
                    <tr>
                        <th>Nr</th>
                        <th>Pokoje</th>
                        <th>Przyjazd</th>
                        <th>Wyjazd</th>
                        <th>Koszt</th>
                        <th>Wpłacono</th>
                        <th>Do zapłaty</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    { rezerwacje.map((r) => (
                        <tr key={r.id_rezerwacji}>
                            <td>{r.id_rezerwacji}</td>
                            <td>{r.pokoje ?? "-"}</td>
                            <td>{r.data_od ?? "-"}</td>
                            <td>{r.data_do ?? "-"}</td>
                            <td>{r.koszt} zł</td>
                            <td>{r.wplacono} zł</td>
                            <td>{r.do_zaplaty}</td>
                            <td>{r.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}