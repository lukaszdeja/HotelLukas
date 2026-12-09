const API_URL = "/api"

//klucz pod ktorym w localStorage trzymamy dane zalogowanego uzytkownika
export const KLUCZ_ZALOGOWANY = "zalogowany";
//zdarzenie wysylane, gdy backend odrzuci token
export const ZDARZENIE_WYLOGOWANIA = "wylogowano";

//nasza wlasna klasa bledu do bledow przychodzacych z api
export class BladApi extends Error {
    status: number;
    podpowiedz?: string;

    constructor(wiadomosc: string, status: number, podpowiedz?: string) {
        super(wiadomosc);
        this.status = status;
        this.podpowiedz = podpowiedz;
    }
}

//w api odczytujemy token zapisany w localstorage, bo zwykly moduł nie umie korzystac
//z kontekstu reacta
function pobierzToken() : string | null {
    const tokenDane = localStorage.getItem(KLUCZ_ZALOGOWANY);
    return tokenDane ? (JSON.parse(tokenDane) as {token : string}).token : null;
}

//generyczna funkcja obsługująca zapytania na wszystkie endpointy w backendzie
export async function zapytanie<T>(sciezka: string, opcje: RequestInit = {}) : Promise<T> {
    const token = pobierzToken();
    const odpowiedz = await fetch(`${API_URL}${sciezka}`, {
        //spreadujemy opcje - do ewentualnego ciala requesta
        ...opcje,
        headers: { 
            "Content-type": "application/json", 
            //dolaczamy token do każdego żądania
            ...(token ? { Authorization : `Bearer ${token}` } : {}),
            ...opcje.headers
        }
    });

    const dane = await odpowiedz.json().catch(() => null);
    if (!odpowiedz.ok) {
        //jesli token wygasl lub jest nieprawidlowy - zdarzenie wylogowania
        if (odpowiedz.status === 401 && token) {
            window.dispatchEvent(new Event(ZDARZENIE_WYLOGOWANIA));
        }
        throw new BladApi(dane?.blad ?? `Błąd serwera ${odpowiedz.status}`, odpowiedz.status, dane?.podpowiedz);
    }

    return dane as T;
}