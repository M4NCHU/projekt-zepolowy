package controllers.view;

public class UserDTOSelect {

    private Long idUzytkownik;
    private String login;
    private String imie;
    private String nazwisko;
    private String nazwaRola;

    public Long getIdUzytkownik() {
        return idUzytkownik;
    }

    public void setIdUzytkownik(Long idUzytkownik) {
        this.idUzytkownik = idUzytkownik;
    }

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getImie() {
        return imie;
    }

    public void setImie(String imie) {
        this.imie = imie;
    }

    public String getNazwisko() {
        return nazwisko;
    }

    public void setNazwisko(String nazwisko) {
        this.nazwisko = nazwisko;
    }

    public String getNazwaRola() {
        return nazwaRola;
    }

    public void setNazwaRola(String nazwaRola) {
        this.nazwaRola = nazwaRola;
    }

    // Getters and setters for all fields
}
