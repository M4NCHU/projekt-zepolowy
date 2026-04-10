
export type ZadanieStatus = "Ukończone" | "W trakcie" | "Do zrobienia";

export type Zadanie = {
  idZadanie: number;
  tytul: string;
  opis: string;
  status: ZadanieStatus | string;
  data_dodania: string;
  data_zakonczenia: string;
  priorytet: number;
  idKomentarz: number;
};
