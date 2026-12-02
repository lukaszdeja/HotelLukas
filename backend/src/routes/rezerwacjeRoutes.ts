import { Router } from "express";
import { rezerwacje } from "../controllers/rezerwacje";

//przypisanie funkcji z controllera rezerwacji do endpointow /api/rezerwacje
export const rezerwacjeRouter = new Router();
rezerwacjeRouter.get("/", rezerwacje);