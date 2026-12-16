import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { dbPool } from "../database";

export type Rola = "gosc" | "recepcjonista" | "administrator";

//funkcja tworząca token jwt dla użytkownika po zalogowaniu
function przypiszToken(id: number, rola: Rola) {
    //token ważny godzinę
    return jwt.sign({ id, rola }, process.env.JWT_SECRET!, { expiresIn: "1h"});
}

//funkcja rejestrujaca konto goscia w bazie danych
export async function rejestracja(req: Request, res: Response) {
    const { imie, nazwisko, email, numer_telefonu, haslo } = req.body;
    //walidacja
    if (typeof haslo !== "string" || haslo.length < 8) {
        return res.status(400).json({ blad: "Minimalna długość hasła - 8 znaków" });
    }
    //hashowanie hasla
    const hasloHash = await bcrypt.hash(haslo, 10);

    //dodajemy użytkownika (goscia) do bazy
    //baza sprawdza unikanlnosc emaila oraz poprawnosc emaila i numeru telefonu
    const { rows } = await dbPool.query(`INSERT INTO gosc (imie, nazwisko, email, numer_telefonu,
    haslo_hash) VALUES ($1, $2, $3, $4, $5) RETURNING id_goscia`, 
        [imie, nazwisko, email, numer_telefonu, hasloHash]
    );
    
    const id_goscia = rows[0].id_goscia;
    res.status(201).json({ token: przypiszToken(id_goscia, "gosc"), rola: "gosc"});
}

//funkcja do zalogowania goscia
export async function logowanieGoscia(req: Request, res: Response) {
    const { email, haslo } = req.body;
    const { rows } = await dbPool.query(`SELECT id_goscia, haslo_hash FROM
    gosc WHERE email = $1
    `, [email]);

    if (rows.length === 0 || !(await bcrypt.compare(haslo ?? "", rows[0].haslo_hash))) {
        return res.status(401).json({ blad: "Nieprawidłowy email lub hasło"});
    }

    res.json({ token: przypiszToken(rows[0].id_goscia, "gosc"), rola: "gosc"});
}

//funkcja do zalogowania pracownika
export async function logowaniePracownika(req: Request, res: Response) {
    const { login, haslo } = req.body;
    const { rows } = await dbPool.query(`SELECT id_pracownika, haslo_hash,
    rola FROM pracownik WHERE login = $1
    `, [login]);

    if (rows.length === 0 || !(await bcrypt.compare(haslo ?? "", rows[0].haslo_hash))) {
        return res.status(401).json({ blad: "Nieprawidłowy email lub hasło"});
    }
    const { id_pracownika, rola } = rows[0];
    res.json({ token: przypiszToken(id_pracownika, rola), rola });
}