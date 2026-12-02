import { Request, Response } from "express";
import { dbPool } from "../database";

//raport przychodow hotelu (widok)
export async function raportPrzychody(req: Request, res: Response) {
    const { rows } = dbPool.query("SELECT * FROM widok_przychody");
    res.json(rows);
}