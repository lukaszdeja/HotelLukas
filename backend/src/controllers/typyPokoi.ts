//kontroler typy pokoi - dodawanie i modyfikowanie przez administratora
import type { Request, Response } from "express";
import { dbPool } from "../database";

//funkcja pobierajaca wszystkie typy pokoi z bazy danych
export async function listaTypow(_req: Request, res: Response) {
    const { rows } = await dbPool.query("SELECT id_typu, nazwa, cena_za_noc, liczba_osob FROM typ_pokoju ORDER BY id_typu");
    res.json(rows);
}

//dodawanie (tworzenie) nowego typu pokoju przez administratora
export async function utworzTyp(req: Request, res: Response) {
    const { nazwa, cena_za_noc, liczba_osob } = req.body;
    //baza danych sprawdza poprawnosc dodawani, bledy bazy sa przekazywane od ErrorRequestHandlera w index.ts
    const { rows } = await dbPool.query(`INSERT INTO typ_pokoju (nazwa, cena_za_noc, liczba_osob) VALUES 
        ($1, $2, $3) RETURNING id_typu, nazwa, cena_za_noc, liczba_osob`, [nazwa, cena_za_noc, liczba_osob]);
    
    res.status(201).json(rows[0]);
}

//edycja typu pokoju
export async function edytujTyp(req: Request, res: Response) {
    const { nazwa, cena_za_noc, liczba_osob } = req.body;
    const { rows } = await dbPool.query(`UPDATE typ_pokoju SET nazwa = $1, cena_za_noc = $2, liczba_osob = $3
        WHERE id_typu = $4 RETURNING id_typu, nazwa, cena_za_noc, liczba_osob`, [nazwa, cena_za_noc, liczba_osob,
        Number(req.params.id)
    ]);
    if (rows.length === 0) {
        return res.status(404).json({ blad: "Nie ma takiego typu pokoju" });
    }
    res.json(rows[0]);
}

//usuwanie typu pokoju
export async function usunTyp(req: Request, res: Response) {
    //baza chroni przed usunieciem typu dla ktorego istnieja pokoje (klucz obcy restrict)
    const { rowCount } = await dbPool.query(`DELETE FROM typ_pokoju WHERE id_typu = $1`, [Number(req.params.id)]);
    if (rowCount === 0) {
        return res.status(404).json({ blad: "Nie ma takiego typu pokoju" });
    }
    res.status(204).end();
}