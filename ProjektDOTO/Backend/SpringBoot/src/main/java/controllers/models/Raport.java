package controllers.models;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Raport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idRaport;
    @Column (nullable = false)
    private String tytul;
    private String opis;
    @Column(nullable = false)
    private LocalDateTime dataUtworzenia;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idProjekt")
    private Projekt projekt;


    public Raport() {}


    public Raport(String tytul, String opis, Projekt projekt) {
        this.tytul = tytul;
        this.opis = opis;
        this.projekt = projekt;
        this.dataUtworzenia = LocalDateTime.now(); // Data utworzenia raportu
    }

    public Long getIdRaport() {
        return idRaport;
    }

    public void setIdRaport(Long idRaport) {
        this.idRaport = idRaport;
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

    public Projekt getProjekt() {
        return projekt;
    }

    public void setProjekt(Projekt projekt) {
        this.projekt = projekt;
    }

    public LocalDateTime getDataUtworzenia() {
        return dataUtworzenia;
    }

    public void setDataUtworzenia(LocalDateTime dataUtworzenia) {
        this.dataUtworzenia = dataUtworzenia;
    }


}
