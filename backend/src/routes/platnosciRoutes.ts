import { Router } from "express";
import { ksiegujWplate } from "../controllers/platnosci";

export const platnosciRouter = Router();
platnosciRouter.post("/", ksiegujWplate);