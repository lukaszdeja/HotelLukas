import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { KLUCZ_ZALOGOWANY, ZDARZENIE_WYLOGOWANIA } from "../api/klient";
import type { Rola } from "../types/rola";

//typ - dane zwrocone z backendu po zalogowaniu
export type Uzytkownik = { token: string, rola: Rola };

//typ dla kontekstu reactowego (zalogowany uzytkownik)
type AutoryzacjaKontekst = {
    uzytkownik: Uzytkownik | null;
    zaloguj: (dane: Uzytkownik) => void;
    wyloguj: () => void;
};

const Kontekst = createContext<AutoryzacjaKontekst | null>(null);

//provider - udostępnia kontekst zalogowania dzieciom - wszystkim komponentom
export function AutoryzacjaProvider({ children } : { children: ReactNode }) {
    //stan początkowy z local storage
    const [uzytkownik, setUzytkownik] = useState<Uzytkownik | null>(() => {
        const token = localStorage.getItem(KLUCZ_ZALOGOWANY);
        return token ? (JSON.parse(token) as Uzytkownik) : null;
    });

    function zaloguj(dane: Uzytkownik) {
        localStorage.setItem(KLUCZ_ZALOGOWANY, JSON.stringify(dane));
        setUzytkownik(dane);
    }

    function wyloguj() {
        localStorage.removeItem(KLUCZ_ZALOGOWANY);
        setUzytkownik(null);
    }

    //jesli token jest wygasly albo zly - to wylogowanie
    useEffect(() => {
        const poWylogowaniu = () => {
            localStorage.removeItem(KLUCZ_ZALOGOWANY);
            setUzytkownik(null);
        };
        window.addEventListener(ZDARZENIE_WYLOGOWANIA, poWylogowaniu);
        return () => window.removeEventListener(ZDARZENIE_WYLOGOWANIA, poWylogowaniu);
    }, []);

    //komponent udostepnia kontekst dzieciom
    return (
        <Kontekst.Provider value={{uzytkownik, zaloguj, wyloguj}}>
            {children}
        </Kontekst.Provider>
    );
}

//hook do odczytu i zmiany stanu zalogowania w komponentach
export function useAutoryzacja() {
    const kontekst = useContext(Kontekst);
    if (!kontekst) {
        throw new Error("Hook useAutoryzacja musi być użyty wewnątrz AutoryzacjaProvider");
    }
    return kontekst;
}