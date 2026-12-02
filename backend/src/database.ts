import 'dotenv/config';
import pg from 'pg';

//daty jako tekst a nie Date()
pg.types.setTypeParser(1082, (v) => v);

//pula klientow zamiast jednego, poniewaz jeden klient moze wykonywac jedno zapytanie jednoczesnie
export const dbPool = new pg.Pool();

//dla kazdego otwartego polaczenia z puli wykonujemy SET search_path zeby nie pisac w poleceniach hotel.
dbPool.on('connect', (client) => {
    client.query('SET search_path TO hotel');
});
