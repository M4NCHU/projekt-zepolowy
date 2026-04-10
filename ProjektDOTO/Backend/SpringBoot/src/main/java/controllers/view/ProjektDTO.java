package controllers.view;

import controllers.models.UzytkownikProjekt;
import controllers.models.Zadanie;
import lombok.Setter;

import javax.persistence.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;


public class ProjektDTO {

    private Long idProjekt;
    private String tytul;
    private String opis;
    private LocalDateTime dataDodania;
    private LocalDateTime dataZakonczenia;

    // Gettery i settery dla wszystkich pól

    public Long getIdProjekt() {
        return idProjekt;
    }

    public void setIdProjekt(Long idProjekt) {
        this.idProjekt = idProjekt;
    }

    public String getTytul() {
        return tytul;
    }

    public void setTytul(String tytul) {
        this.tytul = tytul;
    }

    public String getOpis() {
        return opis;
    }

    public void setOpis(String opis) {
        this.opis = opis;
    }

    public LocalDateTime getDataDodania() {
        return dataDodania;
    }

    public void setDataDodania(LocalDateTime dataDodania) {
        this.dataDodania = dataDodania;
    }

    public LocalDateTime getDataZakonczenia() {
        return dataZakonczenia;
    }

    public void setDataZakonczenia(LocalDateTime dataZakonczenia) {
        this.dataZakonczenia = dataZakonczenia;
    }

}





