//kontroler pracownikow - tworzenie kont pracownikow, edycja, usuwanie - endpointy admina
import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { dbPool } from "../database";

//lista pracownikow hotelu (get)
export async function listaPracownikow(_req: Request, res: Response) {
    const { rows } = await dbPool.query(`SELECT id_pracownika, imie, nazwisko, login,
        rola FROM pracownik ORDER BY id_pracownika`);
    res.json(rows);
}

//dodawanie konta pracownika
export async function utworzPracownika(req: Request, res: Response) {
    const { imie, nazwisko, login, haslo, rola } = req.body;
    if (typeof haslo !== "string" || haslo.length < 8) {
        return res.status(400).json({ blad: "Hasło musi mieć długość co najmniej 8 znaków" });
    }
    const hasloHash = await bcrypt.hash(haslo, 10);
    //baza danych sprawdza za nas czy rola jest poprawna i czy login jest unikalny
    //i zwraca odpowiedni komunikat
    const { rows } = await dbPool.query(`INSERT INTO pracownik (imie, nazwisko, login,
        haslo_hash, rola) VALUES ($1, $2, $3, $4, $5) RETURNING id_pracownika`, [
            imie, nazwisko, login, hasloHash, rola
    ]);
    res.status(201).json(rows[0]);
}

//edycja konta pracownika (put id)
export async function edytujPracownika(req: Request, res: Response) {
    const { imie, nazwisko, login, haslo, rola } = req.body;
    const id = Number(req.params.id);

    //blokujemy zamiane roli administratora poniewaz w takiej sytuacji moglby zostac system
    //bez admina
    if (id == res.locals.uzytkownik.id && rola !== "administrator") {
        return res.status(400).json({ blad: "Nie możesz odebrać sobie roli administratora" });
    }
    
    let edytowany;
    //sprawdzamy czy podano prawidlowe haslo - tylko wtedy zmieniamy haslo, jesli nie
    //to nic nie robimy z haslem, zmiana hasla jest opcjonalna
    if (typeof haslo === "string" && haslo.length > 0) {
        if (haslo.length < 8) {
            return res.status(400).json({ blad: "Hasło jest za krótkie, musi mieć przynajmniej 8 znaków"});
        }
        edytowany = await dbPool.query(`UPDATE pracownik SET imie = $1, nazwisko = $2,
            login = $3, haslo_hash = $4, rola = $5 WHERE id_pracownika = $6`, [
            imie, nazwisko, login, await bcrypt.hash(haslo, 10), rola, id
        ]);
    } else {
        edytowany = await dbPool.query(`UPDATE pracownik SET imie = $1, nazwisko = $2,
            login = $3, rola = $4 WHERE id_pracownika = $5`, [
            imie, nazwisko, login, rola, id
        ]);
    }

    if (edytowany.rowCount === 0) {
        return res.status(404).json({ blad: "Nie znaleziono pracownika" });
    }
    res.json({ ok: true });
}

//usuniecie konta pracownika
export async function usunPracownika(req: Request, res: Response) {
    const id = Number(req.params.id);
    //zabezpieczenie przed usunieciem swojego konta przez administratora, podobnie jak z odebraniem
    //sobie roli
    if (id === res.locals.uzytkownik.id) {
        return res.status(400).json({ blad: "Nie możesz usunąć swojego konta jako administrator" });
    }
    const { rowCount } = await dbPool.query(`DELETE FROM pracownik WHERE id_pracownika = $1`, [id]);
    if (rowCount === 0) {
        return res.status(404).json({ blad: "Nie ma takiego pracownika" });
    }
    res.status(204).end();
}