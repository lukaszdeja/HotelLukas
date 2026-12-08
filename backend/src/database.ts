import 'dotenv/config';
import pg from 'pg';

//daty jako tekst a nie Date()
pg.types.setTypeParser(1082, (v) => v);

//przy nawiazaniu polaczenia ustawiamy search_path
export const dbPool = new pg.Pool({
    options: '-c search_path=hotel',
});
