import { EnumType } from "typescript";

export type ZadanieStatus = "Ukończone" | "W trakcie" | "Do zrobienia";

export type Zadanie = {
  idZadanie: number;
  tytul: string;
  opis: string;
  status: ZadanieStatus;
  data_dodania: string;
  data_zakonczenia: string;
  priorytet: EnumType;
  idKomentarz: number;
};
