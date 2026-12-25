import { Route, Routes } from "react-router";
import { Uklad } from "./components/Uklad";
import { StronaRecepcji } from "./pages/StronaRecepcji";
import { ChronionaTrasa } from "./components/ChronionaTrasa";
import { StronaStartowa } from "./pages/StronaStartowa";
import { StronaLogowania } from "./pages/StronaLogowania";
import { StronaRejestracji } from "./pages/StronaRejestracji";
import { StronaGoscia } from "./pages/StronaGoscia";
import { StronaMojeRezerwacje } from "./pages/StronaMojeRezerwacje";
import { StronaRaportow } from "./pages/StronaRaportow";
import { StronaTypowPokoi } from "./pages/StronaTypowPokoi";
import { StronaPokoi } from "./pages/StronaPokoi";
import { StronaPracownikow } from "./pages/StronaPracownikow";

export default function App() {
    return (
        <Routes>
            <Route element={<Uklad />}>
                <Route path="/" element={<StronaStartowa />} />
                <Route path="/logowanie" element={<StronaLogowania />} />
                <Route path="/rejestracja" element={<StronaRejestracji />} />

                <Route element={<ChronionaTrasa role={["gosc"]} />}>
                    <Route path="/pokoje" element={<StronaGoscia />} />
                    <Route path="/moje-rezerwacje" element={<StronaMojeRezerwacje />} />
                </Route>
                <Route element={<ChronionaTrasa role={["recepcjonista", "administrator"]}/>}>
                    <Route path="/recepcja" element={<StronaRecepcji />} />
                </Route>
                <Route element={<ChronionaTrasa role={["administrator"]} />}>
                    <Route path="/admin/raporty" element={<StronaRaportow />} />
                    <Route path="/admin/typy-pokoi" element={<StronaTypowPokoi />} />
                    <Route path="/admin/pokoje" element={<StronaPokoi />} />
                    <Route path="/admin/pracownicy" element={<StronaPracownikow />} />
                </Route>
            </Route>
        </Routes>
    );
}