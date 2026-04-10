package controllers.view;

import java.time.LocalDateTime;

public class ProjectDTOEdit {
    private String tytul;
    private String opis;
    private LocalDateTime dataDodania;
    private LocalDateTime dataZakonczenia;

    public String getTytul() {
        return tytul;
    }

    public String getOpis() {
        return opis;
    }

    public LocalDateTime getDataDodania() {
        return dataDodania;
    }

    public LocalDateTime getDataZakonczenia() {
        return dataZakonczenia;
    }

    public void setTytul(String tytul) {
        this.tytul = tytul;
    }

    public void setOpis(String opis) {
        this.opis = opis;
    }

    public void setDataDodania(LocalDateTime dataDodania) {
        this.dataDodania = dataDodania;
    }

    public void setDataZakonczenia(LocalDateTime dataZakonczenia) {
        this.dataZakonczenia = dataZakonczenia;
    }
}
