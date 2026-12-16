import { Navigate } from "react-router";
import { useAutoryzacja } from "../context/AutoryzacjaContext";

//strona startowa - przekierowuje odpowiednio dla kazdej roli
export function StronaStartowa() {
    const { uzytkownik } = useAutoryzacja();

    if (!uzytkownik) { 
        return <Navigate to="/logowanie" replace />; 
    }
    if (uzytkownik.rola !== "gosc") { 
        return <Navigate to="/recepcja" replace />; 
    }

    if (uzytkownik.rola === "gosc") {
        return <Navigate to="/pokoje" replace />
    }
    
}