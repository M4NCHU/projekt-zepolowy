package controllers.view;

import java.time.LocalDateTime;

public class RaportDTO {
    private String tytulZadania;
    private String uzytkownik;
    private LocalDateTime data;
    private String status;

    // Konstruktor
    public RaportDTO(String tytulZadania, String uzytkownik, LocalDateTime data, String status) {
        this.tytulZadania = tytulZadania;
        this.uzytkownik = uzytkownik;
        this.data = data;
        this.status = status;
    }

    // Gettery i settery
    public String getTytulZadania() {
        return tytulZadania;
    }

    public void setTytulZadania(String tytulZadania) {
        this.tytulZadania = tytulZadania;
    }

    public String getUzytkownik() {
        return uzytkownik;
    }

    public void setUzytkownik(String uzytkownik) {
        this.uzytkownik = uzytkownik;
    }

    public LocalDateTime getData() {
        return data;
    }

    public void setData(LocalDateTime data) {
        this.data = data;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
