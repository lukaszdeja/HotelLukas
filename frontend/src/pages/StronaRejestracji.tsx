import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { zarejestruj, type DaneRejestracji } from "../api/autoryzacja";
import { BladApi } from "../api/klient";
import { useAutoryzacja } from "../context/AutoryzacjaContext";

//komponent strony rejestracji
export function StronaRejestracji() {
    const { zaloguj } = useAutoryzacja();
    const przekieruj = useNavigate();
    const [dane, setDane] = useState<DaneRejestracji>({
        imie: "", nazwisko: "", email: "", numer_telefonu: "", haslo: ""
    });

    const [blad, setBlad] = useState("");

    //jedna funkcja nadpisujaca stan danych po zmianie w formularzu
    function nadpiszStan(e: React.ChangeEvent<HTMLInputElement>) {
        setDane({...dane, [e.target.name] : e.target.value});
    }

    async function rejestruj(e: FormEvent) {
        e.preventDefault();
        try {
            //logujemy po rejestracji
            zaloguj(await zarejestruj(dane));
            przekieruj("/");
        } catch (err) {
            setBlad(err instanceof BladApi ? err.message : "Błąd połączenia z serwerem");
        }
    }

    return (
        <div className="formularzSrodek">
            <form className="formularzLogowania" onSubmit={rejestruj}>
                <h2>Rejestracja</h2>
                <input name="imie" placeholder="Imię" value={dane.imie} onChange={nadpiszStan} required />
                <input name="nazwisko" placeholder="Nazwisko" value={dane.nazwisko} onChange={nadpiszStan} required />
                <input name="email" type="email" placeholder="Adres email" value={dane.email} onChange={nadpiszStan} required />
                <input name="numer_telefonu" type="tel" placeholder="Numer telefonu" value={dane.numerTelefonu} onChange={nadpiszStan} required />
                <input name="haslo" type="password" minLength={8} placeholder="Hasło (co najmniej 8 znaków)" value={dane.haslo} onChange={nadpiszStan} required />
                <button type="submit">Zarejestruj</button>
                {blad && <p className="blad">{blad}</p>}
                <p>Masz już konto? <Link to="/logowanie">Zaloguj się</Link></p>
            </form>
        </div>
    );
}