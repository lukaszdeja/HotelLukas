//komponent tabeli wspolny dla wszystkich raportow

type Props = {
    wiersze: Record<string, unknown>[];
    //ladniejsze i czytelniejsze naglowki kolumn niz te z bazy (opcjonalne)
    naglowki?: Record<string, string>;
}

//komponent tabeli
export function TabelaRaporty({ wiersze, naglowki = {} } : Props) {
    if (wiersze.length === 0) {
        return <p>Nie ma jeszcze danych do wyświetlenia.</p>;
    }
    //klucze pierwszego wiersza (nazwy kolumn)
    const kolumny = Object.keys(wiersze[0]);
    return (
        <table>
            <thead>
                <tr>
                    {kolumny.map((k) => <th key={k}>{naglowki[k] ?? k}</th>)}
                </tr>
            </thead>
            <tbody>
                {wiersze.map((w, i) => (
                    <tr key={i}>
                        {kolumny.map((k) => <td key={k}>{String(w[k] ?? "-")}</td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}