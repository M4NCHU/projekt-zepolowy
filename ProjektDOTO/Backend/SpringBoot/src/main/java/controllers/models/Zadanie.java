package controllers.models;

import javax.persistence.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
public class Zadanie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idZadanie;
    @Column(nullable = false)
    private String tytul;
    private String opis;
    @Column(nullable = false)
    private String status;
    @Column(nullable = false)
    private LocalDateTime dataDodania;
    private LocalDateTime dataZakonczenia;
    private Integer priorytet;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idProjekt")
    private Projekt projekt;
    
    @OneToMany(mappedBy = "zadanie", orphanRemoval = true)
    private Set<UzytkownikZadanie> uzytkownikZadania = new HashSet<>();

    @OneToMany(mappedBy = "zadanie", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Komentarz> komentarze = new HashSet<>();
    public Zadanie() {
    }
    public Zadanie(String tytul, String opis, Long projekt, String status, LocalDateTime dataDodania, Long uzytkownik) {
    }
    public Zadanie(String tytul, String opis, Projekt projekt, String status/*, Uzytkownik uzytkownik*/) {
        this.tytul = tytul;
        this.opis = opis;
        this.projekt = projekt;
        this.status = status;
        //this.uzytkownik = uzytkownik;
        this.dataDodania = LocalDateTime.now(); // Automatycznie ustawia aktualną datę
        this.dataZakonczenia = LocalDateTime.now(); // Automatycznie ustawia aktualną datę
    }
    public Long getIdZadanie() {
        return idZadanie;
    }

    public void setIdZadanie(Long idZadanie) {
        this.idZadanie = idZadanie;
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

    public Set<Komentarz> getKomentarze() {
        return komentarze;
    }

    public Projekt getProjekt() {
        return projekt;
    }

    public void setProjekt(Projekt projekt) {
        this.projekt = projekt;
    }

   public Set<UzytkownikZadanie> getUzytkownikZadania() {
       return uzytkownikZadania;
   }

    public void setUzytkownikZadania(Set<UzytkownikZadanie> uzytkownikZadania) {
        this.uzytkownikZadania = uzytkownikZadania;
    }
    public void setKomentarze(Set<Komentarz> komentarze) {
        this.komentarze = komentarze;
    }
}

