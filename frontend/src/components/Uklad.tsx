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
                </nav>
                <div className="konto">
                    { uzytkownik ? (
                        <>
                            <span> Zalogowano jako: {uzytkownik.rola} </span>
                            <button onClick={wylogowanie}>Wyloguj</button>
                        </>
                    ) : (
                        <NavLink to="/logowanie">Zaloguj się</NavLink>
                    )}
                </div>
            </header>
            <main className="tresc">
                <Outlet />
            </main>
        </>
  );
}