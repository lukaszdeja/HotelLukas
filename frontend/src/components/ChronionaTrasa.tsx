import { Navigate, Outlet } from "react-router";
import { useAutoryzacja } from "../context/AutoryzacjaContext";
import type { Rola } from "../types/rola";

//komponent wpuszczajacy uprawnionych uzytkownikow na poszczegolne trasy,
//przekierowuje nieuprawnionych
export function ChronionaTrasa({ role } : { role: Rola[] }) {
    const { uzytkownik } = useAutoryzacja();
    if (!uzytkownik) {
        return <Navigate to="/logowanie" replace />
    }
    if (!role.includes(uzytkownik.rola)) {
        return <p className="blad">Brak dostępu</p>
    }
    return <Outlet />
}