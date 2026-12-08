import type { Rezerwacja } from ""../types/rezerwacja";

type Props = { rezerwacja: Rezerwacje[] };

//komponent - tabela z rezerwacjami
export default function TabelaRezerwacji({ rezerwacje } : Props) {
    if (rezerwacje.length === 0) {
        return <p>Brak rezerwacji</p>
    }

    return (
        <table>
            <thead>
                <tr>    
                    <th>Numer</tr>
                    <th>Gość</th>
                    <th>Koszt</th>
                    <th>Wpłacono</th>
                    <th>Do zapłaty</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                { rezerwacje.map(r) => (
                    <tr key = {r.id_rezerwacji}>
                        <td>{r.id_rezerwacji}</td>
                        <td>{r.imie} {r.nazwisko}</td>
                        <td>{r.koszt} zł</td>
                        <td>{r.wplacono} zł</td>
                        <td>{r.do_zaplaty} zł</td>
                        <td>{r.status} </td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}