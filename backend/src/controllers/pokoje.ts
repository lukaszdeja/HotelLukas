import type { Request, Response } from "express";
import { dbPool } from "../database";

//endpoint goscia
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

//endpointy administratora - do edycji analogicznie jak typy pokoi
//lista pokoi
export async function listaPokoi(_req: Request, res: Response) {
    const { rows } = await dbPool.query(`SELECT p.id_pokoju, p.numer, p.id_typu, t.nazwa AS typ FROM pokoj p JOIN
        typ_pokoju t ON p.id_typu = t.id_typu ORDER BY p.numer`);
    
    res.json(rows);
}

//tworzenie pokoju (dodanie do bazy)
export async function utworzPokoj(req: Request, res: Response) {
    const { numer, id_typu } = req.body;
    const { rows } = await dbPool.query(`INSERT INTO pokoj (numer, id_typu) VALUES ($1, $2) RETURNING id_pokoju`,
        [numer, id_typu]
    );
    res.status(201).json(rows);
}

//edycja pokoju
export async function edytujPokoj(req: Request, res: Response) {
    const { numer, id_typu } = req.body;
    const { rowCount } = await dbPool.query(`UPDATE pokoj SET numer = $1, id_typu = $2 WHERE id_pokoju = $3`,
        [numer, id_typu, Number(req.params.id)]
    );
    if (rowCount === 0) {
        return res.status(404).json({ blad: "Nie znaleziono pokoju" });
    }
    res.json({ ok: true });
}

//usuniecie pokoju
export async function usunPokoj(req: Request, res: Response) {
    const { rowCount } = await dbPool.query(`DELETE FROM pokoj WHERE id_pokoju = $1`, [Number(req.params.id)]);
    if (rowCount === 0) {
        return res.status(404).json({ blad: "Nie znaleziono pokoju" });
    }
    res.status(204).end();
}