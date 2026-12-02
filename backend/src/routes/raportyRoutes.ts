import { Router } from "express";
import { raportPrzychody } from "../controllers/raporty";

//funkcje z kontrolera dla endpointow /api/raporty
export const raportyRouter = new Router();
raportyRouter.get("/przychody", raportPrzychody);