import { Router } from "express";
import { ksiegujWplate } from "../controllers/platnosci";

export const platnosciRouter = new Router();
platnosciRouter.post("/", ksiegujWplate);