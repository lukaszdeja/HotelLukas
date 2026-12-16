import { Router } from "express";
import { ksiegujWplate } from "../controllers/platnosci";
import { wymagaRoli } from "../middleware/autoryzacja";

export const platnosciRouter = Router();
platnosciRouter.post("/", wymagaRoli("recepcjonista", "administrator"), ksiegujWplate);