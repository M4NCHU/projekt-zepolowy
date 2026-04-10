package controllers.models;

import javax.persistence.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
public class Projekt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idProjekt;
    @Column(nullable = false)
    private String tytul;
    private String opis;
    @Column(nullable = false)
    private LocalDateTime dataDodania;
    private LocalDateTime dataZakonczenia;

    @OneToMany(mappedBy = "projekt", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<UzytkownikProjekt> uzytkownicyProjekty = new HashSet<>();

    @OneToMany(mappedBy = "projekt", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Set<Zadanie> zadania = new HashSet<>();
    public Projekt() {
    }
    public Projekt(String tytul, String opis) {
        this.tytul = tytul;
        this.opis = opis;
        this.dataDodania = LocalDateTime.now(); // Automatycznie ustawia bieżącą datę i czas

    }

    // Gettery i settery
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

    public Set<UzytkownikProjekt> getUzytkownicyProjekty() {
        return uzytkownicyProjekty;
    }

    public void setUzytkownicyProjekty(Set<UzytkownikProjekt> uzytkownicyProjekty) {
        this.uzytkownicyProjekty = uzytkownicyProjekty;
    }

    public Set<Zadanie> getZadania() {
        return zadania;
    }

    public void setZadania(Set<Zadanie> zadania) {
        this.zadania = zadania;
    }
}
