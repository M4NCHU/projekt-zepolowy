package controllers.view;

import java.time.LocalDateTime;


public class TaskDTO {
    private String tytul;
    private String opis;
    private String status;
    private LocalDateTime dataDodania;
    private LocalDateTime dataZakonczenia;
    private Integer priorytet;
    private Long idProjekt;
    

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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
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

    public Integer getPriorytet() {
        return priorytet;
    }

    public void setPriorytet(Integer priorytet) {
        this.priorytet = priorytet;
    }

    public Long getIdProjekt() {
        return idProjekt;
    }

    public void setIdProjekt(Long idProjekt) {
        this.idProjekt = idProjekt;
    }

    
}
