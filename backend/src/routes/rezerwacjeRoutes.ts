import { Router } from "express";
import { rezerwacje, zarezerwuj, mojeRezerwacje } from "../controllers/rezerwacje";
import { wymagaRoli } from "../middleware/autoryzacja";

//przypisanie funkcji z controllera rezerwacji do endpointow /api/rezerwacje
export const rezerwacjeRouter = Router();
rezerwacjeRouter.get("/", wymagaRoli("recepcjonista", "administrator"), rezerwacje);
rezerwacjeRouter.get("/moje", wymagaRoli("gosc"), mojeRezerwacje);
rezerwacjeRouter.post("/", wymagaRoli("gosc"), zarezerwuj);