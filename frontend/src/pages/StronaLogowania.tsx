import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { logowanieGosc, logowaniePracownik } from "../api/autoryzacja";
import { BladApi } from "../api/klient";
import { useAutoryzacja } from "../context/AutoryzacjaContext";

//komponent strony logowania dla gosci i pracownikow
export function StronaLogowania() {
    //hook z kontekstu
    const { zaloguj } = useAutoryzacja();
    const przekieruj = useNavigate();
    //stan - czy logowanie jako pracownik
    const [pracownik, setPracownik] = useState(false);
    //login lub email
    const [kluczLogowania, setKluczLogowania] = useState("");
    //haslo
    const [haslo, setHaslo] = useState("");
    const [blad, setBlad] = useState("");

    async function loguj(e: FormEvent) {
        e.preventDefault();
        try {
            const dane = pracownik ? await logowaniePracownik(kluczLogowania, haslo) : await logowanieGosc(kluczLogowania, haslo);
            zaloguj(dane);
            //przekierowanie na strone startową po zapisie tokenu
            przekieruj("/"); 
        } catch (err) {
            console.error(err);
            setBlad(err instanceof BladApi ? err.message : "Błąd serwera");
        }
    }

    return (
        <div className="formularzSrodek">
            <form onSubmit={loguj} className="formularzLogowania">
                <h2>Logowanie</h2>
                <input placeholder={pracownik ? "Login" : "E-mail"}
                    value={kluczLogowania} onChange={(e) => setKluczLogowania(e.target.value)} required />
                <input type="password" placeholder="Hasło"
                    value={haslo} onChange={(e) => setHaslo(e.target.value)} required />
                <label className="przelacz">
                    <input type="checkbox" checked={pracownik} onChange={(e) => setPracownik(e.target.checked)} />
                    Jestem pracownikiem hotelu
                </label>
                <button type="submit">Zaloguj</button>
                {blad && <p className="blad">{blad}</p>}
            </form>
        </div>
    );
}