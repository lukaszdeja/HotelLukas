import { Router } from "express";
import { rejestracja, logowanieGoscia, logowaniePracownika } from "../controllers/autoryzacja";

export const autoryzacjaRouter = Router();
autoryzacjaRouter.post("/rejestracja", rejestracja);
autoryzacjaRouter.post("/logowanie", logowanieGoscia);
autoryzacjaRouter.post("/logowanie-pracownika", logowaniePracownika);