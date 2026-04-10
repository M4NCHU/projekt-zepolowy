import { JwtPayload } from "jwt-decode";

export type Uzytkownik = {
  idUzytkownik: number;
  login: string;
  passwordHash: string;
  idRola: number;
  email: string;
  nazwisko: string;
  imie: string;
};

export interface UzytkownikJWT extends JwtPayload {
  roles: string;
  sub: string;
  iat: number;
  exp: number;
}

export type UserLoginType = {
  login: string;
  password: string;
};
