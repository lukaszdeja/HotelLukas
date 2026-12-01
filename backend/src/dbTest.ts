import 'dotenv/config'
import pg from 'pg'

//daty chcemy wyswietlac w aplikacji jako tekst, bez konwersji do klasy Date z inna strefa czasowa - w celach pogladowych
pg.types.setTypeParser(1082, (v) => v);

//testowa funkcja laczaca sie z baza danych
//dane polaczenia z baza sa wziete z pliku .env - dzieki czemu haslo i dane wrazliwe nie znajduje sie w kodzie
async function dbTest() {
    //obiekt laczacy sie z baza danych
    const client = new pg.Client();
    await client.connect();

    //lista rezerwacji z ich statusami platnosci - historyjka 15 [M]
    //gdyby dodac id uzytkownika do filtracji to historyjka 9 [M] - moja rezerwacja
    const result = await client.query("SELECT * FROM hotel.widok_rezerwacje_platnosci ORDER BY id_rezerwacji");
    //wyswieltamy wynik i zamykamy polaczenie z baza
    console.table(result.rows);
    await client.end();
}

//jezeli pojawil sie blad polaczenia z baza to go wylapujemy
dbTest().catch((e) => {
    console.error("Wystąpił błąd: ", e.message);
    process.exit(1);
})