import type { Request, Response } from "express";
import { dbPool } from "../database";

//raport przychodow hotelu (widok)
export async function raportPrzychody(req: Request, res: Response) {
    const { rows } = await dbPool.query("SELECT * FROM widok_przychody");
    res.json(rows);
}

//raport popularnosci pokojow (widok)
export async function raportPopularnosc(req: Request, res: Response) {
    const { rows } = await dbPool.query("SELECT * FROM widok_popularnosci_pokojow");
    res.json(rows);
}

//raport najlepszych gosci (widok)
export async function raportNajlepsiGoscie(req: Request, res: Response) {
    const { rows } = await dbPool.query("SELECT * FROM widok_najlepszych_gosci");
    res.json(rows);
}

//raport rzadko wybieranych pokoi (widok)
export async function raportRzadkiePokoje(req: Request, res: Response) {
    const { rows } = await dbPool.query("SELECT * FROM widok_rzadkie_pokoje");
    res.json(rows);
}


export async function raportMiesiacePonadSrednia(req: Request, res: Response) {
    const { rows } = await dbPool.query("SELECT * FROM widok_miesiace_ponad_srednia");
    res.json(rows);
}