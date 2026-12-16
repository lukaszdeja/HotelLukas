import type { Request, Response } from "express";
import { dbPool } from "../database.ts";

//funkcja ksiegujaca wplate - POST /api/platnosci
export async function ksiegujWplate(req: Request, res: Response) {
    const { id_rezerwacji, kwota, rodzaj } = req.body;

    //walidacja danych z żądania
    if (!Number.isInteger(id_rezerwacji) || Number.isNaN(Number(kwota))) {
        return res.status(400).json({ blad: "id_rezerwacji musi być liczbą całkowitą a kwota musi być liczbą" });
    }

    //na razie id na sztywno 1, później będzie brane z tokenu po dodaniu logowania
    const idPracownika = res.locals.uzytkownik.id;
    //dodanie płatności - docelowo wykorzystywana do tego bedzie funkcja z bazy zaksieguj_wplate
    //jednak na potrzeby mikrozadania zwyczajny insert z parametrami
    const { rows } = await dbPool.query(`INSERT INTO platnosc (id_rezerwacji, id_pracownika, kwota, rodzaj)
        VALUES ($1, $2, $3, $4) RETURNING id_platnosci`, [
        id_rezerwacji, idPracownika, kwota, rodzaj
    ]);

    res.status(201).json({ id_platnosci: rows[0].id_platnosci });
}