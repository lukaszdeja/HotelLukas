import { Router } from "express";
import { listaTypow, utworzTyp, edytujTyp, usunTyp } from "../controllers/typyPokoi";
import { wymagaRoli } from "../middleware/autoryzacja";

//trasy dla typow pokoi, funkcji z kontrolera
export const typyPokoiRouter = Router();
//wszystkie sa tylko dla administratora
typyPokoiRouter.use(wymagaRoli("administrator"));
typyPokoiRouter.get("/", listaTypow);
typyPokoiRouter.post("/", utworzTyp);
typyPokoiRouter.put("/:id", edytujTyp);
typyPokoiRouter.delete("/:id", usunTyp);