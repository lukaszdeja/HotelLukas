import type { Request, Response } from "express";
import { dbPool } from "../database";

export async function rezerwacje(req: Request, res: Response) {
    //rezerwacje ze statusami dla recepcjonistow
    const { rows } = await dbPool.query(`SELECT id_rezerwacji, imie, nazwisko, data_utworzenia,
    koszt, wplacono, do_zaplaty, status FROM widok_rezerwacje_platnosci ORDER BY id_rezerwacji`);
    res.json(rows);
}

//utworzenie rezerwacji przez gościa POST
export async function zarezerwuj(req: Request, res: Response) {
    const { data_od, data_do, pokoje } = req.body;
    //id z tokenu
    const idGoscia = res.locals.uzytkownik.id;
    //walidacja typow
    if (typeof data_od !== "string" || typeof data_do !== "string" || !Array.isArray(pokoje) || pokoje.length === 0) {
        return res.status(400).json({ blad: "Podaj termin pobytu i wybierz przynajmniej jeden pokój "});
    }
    //walidacja terminow
    const dzisiaj = new Date().toISOString().slice(0, 10);
    if (data_od < dzisiaj) {
        return res.status(400).json({ blad: "Nie można rezerwować terminów z przeszłości" });
    }
    //wyrzucamy ewentualne duplikaty
    const pokojeBezPowtorzen = [...new Set(pokoje.map(Number))];
    //polaczenie z puli - calosc to jedna transakcja
    const klient = await dbPool.connect();
    try {
        await klient.query("BEGIN");
        //utworzenie samej w sobie rezerwacji
        const { rows } = await klient.query("INSERT INTO rezerwacja (id_goscia) VALUES ($1) RETURNING id_rezerwacji",
            [idGoscia]
        );

        const idRezerwacji = rows[0].id_rezerwacji;

        //pokoje tej rezerwacji - tabela rezerwacja_pokoj
        for (const idPokoju of pokojeBezPowtorzen) {
            await klient.query(`INSERT INTO rezerwacja_pokoj (id_rezerwacji, id_pokoju,
            data_od, data_do) VALUES ($1, $2, $3, $4)`, [
                idRezerwacji, idPokoju, data_od, data_do
            ]);
        }
        //koszt zwracamy dla goscia
        const koszt = await klient.query("SELECT koszt_rezerwacji($1) AS koszt", [idRezerwacji]);
        await klient.query("COMMIT");
        res.status(201).json({ id_rezerwacji: idRezerwacji, koszt: koszt.rows[0].koszt });
    } catch (e) {
        //w przypadku jakiegokolwiek bledu lub wyjatku cofamy transakcje do początku
        await klient.query("ROLLBACK");
        throw e;
    } finally {
        //zwalniamy połączenie
        klient.release();
    }
}

//Moje rezerwacje (gość GET)
export async function mojeRezerwacje(req: Request, res: Response) {
    //id z tokenu
    const idGoscia = res.locals.uzytkownik.id;
    const { rows } = await dbPool.query(`SELECT w.id_rezerwacji, p.pokoje, p.data_od, p.data_do, w.koszt, w.wplacono, w.do_zaplaty, w.status
        FROM widok_rezerwacje_platnosci w LEFT JOIN (SELECT rp.id_rezerwacji, string_agg(pk.numer, ', ' ORDER BY pk.numer) AS pokoje,
            MIN(rp.data_od) AS data_od, MAX(rp.data_do) AS data_do FROM rezerwacja_pokoj rp JOIN
            pokoj pk ON rp.id_pokoju = pk.id_pokoju GROUP BY rp.id_rezerwacji
        ) p ON w.id_rezerwacji = p.id_rezerwacji WHERE w.id_goscia = $1 ORDER BY p.data_od DESC    
    `, [idGoscia]);
    res.json(rows);
}