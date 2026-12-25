import { Router } from "express";
import { listaPracownikow, utworzPracownika, edytujPracownika, usunPracownika} from "../controllers/pracownicy";
import { wymagaRoli } from "../middleware/autoryzacja";

export const pracownicyRouter = Router();
pracownicyRouter.use(wymagaRoli("administrator"));
pracownicyRouter.get("/", listaPracownikow);
pracownicyRouter.post("/", utworzPracownika);
pracownicyRouter.put("/:id", edytujPracownika);
pracownicyRouter.delete("/:id", usunPracownika);