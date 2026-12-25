import { NavLink, Outlet, useNavigate } from "react-router";
import { useAutoryzacja } from "../context/AutoryzacjaContext";

//uklad aplikacji
export function Uklad() {
    //hooki
    const { uzytkownik, wyloguj } = useAutoryzacja();
    const przekieruj = useNavigate();
    //obsluga wylogowania
    function wylogowanie() {
        wyloguj();
        przekieruj("/logowanie");
    }

    const czyPracownik = uzytkownik && uzytkownik.rola !== "gosc";

    //bazowy układ taki sam, Outlet to aktualnie wyświetlana strona
    return (
        <>
            <header className="naglowek">
                <h1>HotelLukas</h1>
                <nav>
                    { czyPracownik && <NavLink to="/recepcja">Recepcja</NavLink> }
                    {uzytkownik?.rola === "gosc" && (
                        <>
                            <NavLink to="/pokoje">Zarezerwuj pobyt</NavLink>
                            <NavLink to="/moje-rezerwacje">Moje rezerwacje</NavLink>
                        </>
                    )}
                    {uzytkownik?.rola === "administrator" && (
                        <>
                            <NavLink to="/admin/raporty">Raporty</NavLink>
                            <NavLink to="/admin/typy-pokoi">Typy pokoi i cennik</NavLink>
                            <NavLink to="/admin/pokoje">Pokoje</NavLink>
                            <NavLink to="/admin/pracownicy">Pracownicy</NavLink>
                        </>
                    )}
                </nav>
                <div className="konto">
                    { uzytkownik ? (
                        <>
                            <span> Zalogowano jako: {uzytkownik.rola} </span>
                            <button onClick={wylogowanie}>Wyloguj</button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/logowanie">Zaloguj się</NavLink>
                            <NavLink to="/rejestracja">Utwórz konto</NavLink>
                        </>
                    )}
                </div>
            </header>
            <main className="tresc">
                <Outlet />
            </main>
        </>
  );
}