import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import { dbPool } from "./database";
import { pokojeRouter } from "./routes/pokojeRoutes"; 
import { rezerwacjeRouter } from "./routes/rezerwacjeRoutes"; 
import { raportyRouter } from "./routes/raportyRoutes";
import { platnosciRouter } from "./routes/platnosciRoutes";
import { autoryzacjaRouter } from "./routes/autoryzacjaRoutes";

const app = express();
//umozliwiamy frontendowi odczytanie odpowiedzi z serwera na innym porcie 
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json())

//podpinamy routery pod odpowiednie endpointy aplikacji
app.use("/api/pokoje", pokojeRouter);
app.use("/api/rezerwacje", rezerwacjeRouter);
app.use("/api/raporty", raportyRouter);
app.use("/api/platnosci", platnosciRouter);
app.use("/api/autoryzacja", autoryzacjaRouter);

const komunikatyOgraniczenBaza: Record<string, string> = {
    rezerwacja_pokoj_kolizja: "Pokój jest już zajęty w tym terminie",
    rezerwacja_pokoj_daty_chk: "Data wyjazdu musi być później niż data przyjazdu",
    gosc_email_uniq: "Konto z tym adresem email już istnieje",
    gosc_email_chk: "Nieprawidłowy adres email",
    gosc_telefon_chk: "Nieprawidłowy numer telefonu"
};

//obslugujemy bledy z bazy danych oraz inne bledy
const obslugaBledow: ErrorRequestHandler = (e, _req, res, next) => {
    //raise exception z bazy danych
    if (e.code === 'P0001') {
        res.status(400).json({ blad: e.message, podpowiedz: e.hint });
    } else if (typeof e.code === "string" && e.code.startsWith("23")) {
        //naruszenia ograniczen z bazy (konflikt z zasobami serwera)
        res.status(409).json({ blad: komunikatyOgraniczenBaza[e.constraint] ?? e.detail ?? e.message, 
            ograniczenie: e.constraint });
    } else {
        console.error(e);
        res.status(500).json({ blad: "Błąd serwera"});
    }
}

app.use(obslugaBledow);

//uruchamiamy aplikacje
const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log("Uruchomiono serwer"));