import { Router } from "express";
import { raportPrzychody, raportPopularnosc, raportNajlepsiGoscie, raportRzadkiePokoje, raportMiesiacePonadSrednia } from "../controllers/raporty";

//funkcje z kontrolera dla endpointow /api/raporty
export const raportyRouter = new Router();
raportyRouter.get("/przychody", raportPrzychody);
raportyRouter.get("/popularnosc", raportPopularnosc);
raportyRouter.get("/najlepsi-goscie", raportNajlepsiGoscie);
raportyRouter.get("/rzadkie-pokoje", raportRzadkiePokoje);
raportyRouter.get("/miesiace-ponad-srednia", raportMiesiacePonadSrednia);