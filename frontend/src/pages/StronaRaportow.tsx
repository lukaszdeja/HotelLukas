import { useState, useEffect } from "react";
import { zapytanie, BladApi } from "../api/klient";
import { TabelaRaporty } from "../components/TabelaRaporty";

//raporty aplikacji zapisujemy w liscie - sciezka plus tytul, mozna dopisac nowe bez trudu
const dostepneRaporty = [
    { sciezka: "przychody", tytul: "Przychody w kolejnych miesiącach" },
    { sciezka: "popularnosc", tytul: "Popularność typów pokoi" },
    { sciezka: "najlepsi-goscie", tytul: "Goście o najwyższych wydatkach" },
    { sciezka: "rzadkie-pokoje", tytul: "Rzadko rezerwowane pokoje" },
    { sciezka: "miesiace-ponad-srednia", tytul: "Miesiące z przychodem ponad średnią" }
];

//rekord z naglowkami kolumn w tabelach z polskimi znakami, ładnie wyglądającymi w aplikacji
//zamiast tych domyslnych z bazy danych
const naglowkiTabel: Record<string, string> =  {
    id_goscia: "Numer gościa", imie: "Imię", nazwisko: "Nazwisko", miesiac: "Miesiąc", 
    liczba_wplat: "Liczba wpłat", przychody: "Przychód (zł)", przychod: "Przychód (zł)",
    typ: "Typ pokoju", typ_pokoju: "Typ pokoju", liczba_pokojow: "Liczba pokoi", liczba_rezerwacji: "Liczba rezerwacji",
    zajete_noce: "Zarezerwowane noce", numer: "Pokój", suma_wplat: "Suma wpłat (zł)"
};

//komponent - ogolna strona raportow, wyswietla wybrany raport
export function StronaRaportow() {
    //stan aplikacji - wybrany raport, dane z bazy, bledy
    const [wybranyRaport, setWybranyRaport] = useState(dostepneRaporty[0].sciezka);
    const [wiersze, setWiersze] = useState<Record<string, unknown>[]>([]);
    const [blad, setBlad] = useState("");

    //przy wybraniu innego raportu (kazdym) zaczytujemy dane z backednu
    useEffect(() => {
        setBlad("");
        zapytanie<Record<string, unknown>[]>(`/raporty/${wybranyRaport}`).then(setWiersze).catch((err) => {
            console.error(err);
            setBlad(err instanceof BladApi ? err.message : "Błąd połączenia z serwerem");
        });
    }, [wybranyRaport]);

    return (
        <>
            <h2>Raporty</h2>
            <div className="zakladki">
                {dostepneRaporty.map((r) => (
                    <button key={r.sciezka} className={r.sciezka === wybranyRaport ? "aktywna" : ""}
                    onClick={() => setWybranyRaport(r.sciezka)}>
                        {r.tytul}
                    </button>
                ))}
            </div>
            {blad ? <p className="blad">{blad}</p> : 
                <TabelaRaporty wiersze={wiersze} naglowki={naglowkiTabel} />
            }
        </>
    );
}