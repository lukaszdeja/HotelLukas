INSERT INTO pracownik (imie, nazwisko, login, haslo_hash, rola) VALUES
  ('Marcin', 'Lopato', 'mlopato', '$2b$10$lmfvGpfdS6dUYnYVObZw2u7144jb.LV2Yo.I3d2U6jFT/BqdnirZm', 'recepcjonista'),
  ('Andrzej', 'Ogorzalek', 'aogo', '$2b$10$lmfvGpfdS6dUYnYVObZw2u7144jb.LV2Yo.I3d2U6jFT/BqdnirZm', 'administrator');

INSERT INTO gosc (imie, nazwisko, email, numer_telefonu, haslo_hash) VALUES
  ('Lukasz', 'Deja', 'ldeja@gmail.com', '123456789', 'haslomualan'),
  ('Jan', 'Nowak', 'jnowak@gmail.com', '987654321', 'janek'),
  ('Piotr', 'Kowalski', 'pkowalski@gmail.com', '555666777', 'test');

INSERT INTO typ_pokoju (nazwa, cena_za_noc, liczba_osob) VALUES ('jednoosobowy', 200, 1), ('dwuosobowy', 350, 2);

INSERT INTO pokoj (numer, id_typu) VALUES
  ('101', 1), ('102', 2), ('201', 2), ('202', 1);

INSERT INTO rezerwacja (id_goscia, data_utworzenia) VALUES (1, '2026-10-01'), (1, '2026-10-09'), (2, '2026-10-17'), (3, '2026-10-28');

INSERT INTO rezerwacja_pokoj VALUES (1, 2, '2026-11-10', '2026-11-13', 350), (2, 1, '2026-11-20', '2026-11-22', 200),
  (3, 3, '2026-12-01', '2026-12-03', 350), (4, 2, '2026-12-05', '2026-12-06', 350);

INSERT INTO platnosc (id_rezerwacji, id_pracownika, kwota, data_wplaty, rodzaj) VALUES
  (1, 1, 350, '2026-10-01', 'zaliczka'), (1, 1, 700, '2026-10-08', 'doplata'),
  (2, 1, 200, '2026-10-12', 'zaliczka'), (3, 1, 500, '2026-10-18', 'zaliczka');

INSERT INTO usluga (nazwa, cena, pojemnosc, otwarcie, zamkniecie) VALUES 
('sauna', 50, 8, '12:00', '21:00'), ('basen', 30, 20, '9:00', '21:00'), 
('kręgielnia', 80, 6, '15:00', '22:00');

INSERT INTO rezerwacja (id_goscia, data_utworzenia) VALUES (2, '2026-08-05'), (3, '2026-09-12');

INSERT INTO rezerwacja_pokoj VALUES (5, 3, '2026-08-20', '2026-08-25', 350), (6, 4, '2026-09-20', '2026-09-22', 200);

INSERT INTO platnosc (id_rezerwacji, id_pracownika, kwota, data_wplaty, rodzaj) VALUES (5, 1,  500, '2026-08-05', 'zaliczka'),
  (5, 1, 1250, '2026-08-20', 'doplata'), (6, 1,  400, '2026-09-12', 'zaliczka');

INSERT INTO rezerwacja (id_goscia, data_utworzenia) VALUES (1, '2026-12-20'), (2, '2026-12-21');
INSERT INTO rezerwacja_pokoj (id_rezerwacji, id_pokoju, data_od, data_do, cena_za_noc) VALUES
  (7, 1, '2027-01-10', '2027-01-13', 200), (8, 3, '2027-01-10', '2027-01-12', 350);