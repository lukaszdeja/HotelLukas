const API_URL = "/api"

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


//generyczna funkcja obsługująca zapytania na wszystkie endpointy w backendzie
export async function zapytanie<T>(sciezka: string, opcje: RequestInit = {}) : Promise<T> {
    const odpowiedz = await fetch(`${API_URL}${sciezka}`, {
        //spreadujemy opcje - do ewentualnego ciala requesta
        ...opcje,
        headers: { "Content-type": "application/json", ...opcje.headers}
    });

    const dane = await odpowiedz.json().catch(() => null);
    //jesli odpowiedz nie jest okej to tworzymy wlasny błąd
    if (!odpowiedz.ok) {
        throw new BladApi(dane?.blad ?? `Błąd serwera ${odpowiedz.status}`, odpowiedz.status, dane?.podpowiedz);
    }

    return dane as T;
}