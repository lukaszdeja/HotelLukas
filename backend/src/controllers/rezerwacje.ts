import type { Request, Response } from "express";
import { dbPool } from "../database";

export async function rezerwacje(req: Request, res: Response) {
    //rezerwacje ze statusami dla recepcjonistow
    const { rows } = await dbPool.query(`SELECT id_rezerwacji, imie, nazwisko, data_utworzenia,
    koszt, wplacono, do_zaplaty, status FROM widok_rezerwacje_platnosci ORDER BY id_rezerwacji`);
    res.json(rows);
}