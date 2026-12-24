import { Router } from "express";
import { wolnePokoje, listaPokoi, utworzPokoj, edytujPokoj, usunPokoj } from "../controllers/pokoje";
import { wymagaRoli } from "../middleware/autoryzacja";

//przypisujemy funkcje z controllera do endpointow /api/pokoje
export const pokojeRouter = Router();
pokojeRouter.get("/wolne", wolnePokoje);
pokojeRouter.get("/", wymagaRoli("administrator"), listaPokoi);
pokojeRouter.post("/", wymagaRoli("administrator"), utworzPokoj);
pokojeRouter.put("/:id", wymagaRoli("administrator"), edytujPokoj);
pokojeRouter.delete("/:id", wymagaRoli("administrator"), usunPokoj);
