import { NavLink, Outlet } from "react-router";

//uklad aplikacji
export function Uklad() {
    //bazowy układ taki sam, Outlet to aktualnie wyświetlana strona
    return (
        <>
            <header className="naglowek">
                <h1>HotelLukas</h1>
                <nav>
                    <NavLink to="/recepcja">Recepcja</NavLink>
                </nav>
            </header>
            <main className="tresc">
                <Outlet />
            </main>
        </>
  );
}