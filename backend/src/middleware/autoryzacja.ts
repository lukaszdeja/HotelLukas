import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { Rola } from "../controllers/autoryzacja";

//fabryka funkcji pośredniczących (middleware) - przed odebraniem żądania serwer
//tworzy funkcje która sprawdza token oraz rolę - czy ma dostęp, czy jest dozwolona
export function wymagaRoli(...dozwoloneRole: Rola[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ blad: "Nie jesteś zalogowany" });
        }

        try {
            const daneToken = jwt.verify(token, process.env.JWT_SECRET!) as { id: number; rola: Rola};
            if (!dozwoloneRole.includes(daneToken.rola)) {
                return res.status(403).json({ blad: "Nie masz uprawnień"});
            }

            //dane z tokenu przekazujemy do kontrolera w obrebie tego samego żądania
            res.locals.uzytkownik = daneToken;
            next();
        } catch {
            return res.status(401).json({ blad: "Zaloguj się ponownie" });
        }
    }
}