import type { Request, Response } from "express";
import { dbPool } from "../database.ts";

export async function wolnePokoje(req: Request, res: Response) {
    //parametry szukania z parametrow GET
    const { od: data_od, do: data_do, liczba_osob } = req.query;

    if (typeof data_od !== "string" || typeof data_do !== "string") {
        return res.status(400).json({ blad: "Podaj daty w formacie RRRR-MM-DD" });
    }
    //wyciagamy z bazy wolne pokoje korzystajac z funkcji
    const { rows } = await dbPool.query("SELECT * FROM wolne_pokoje($1, $2, p_liczba_osob => $3)", [
        data_od, data_do, liczba_osob ? Number(liczba_osob) : null
    ]);
    res.json(rows);
}