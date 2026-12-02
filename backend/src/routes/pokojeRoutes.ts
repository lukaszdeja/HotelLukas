import { Router } from "express";
import { wolnePokoje } from "../controllers/pokoje";

//przypisujemy funkcje z controllera do endpointow /api/pokoje
export const pokojeRouter = new Router();
pokojeRouter.get("/wolne", wolnePokoje);
