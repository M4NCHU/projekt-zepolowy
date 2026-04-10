package controllers.models;


import javax.persistence.*;

@Entity
@Table(name = "UzytkownikProjekt", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"idUzytkownik", "idProjekt"})
})
public class UzytkownikProjekt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idUzytkownik")
    private Uzytkownik uzytkownik;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idProjekt")
    private Projekt projekt;

    public UzytkownikProjekt() {}

    public UzytkownikProjekt(Uzytkownik uzytkownik, Projekt projekt) {
        this.uzytkownik = uzytkownik;
        this.projekt = projekt;
    }



    // Gettery i settery
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Uzytkownik getUzytkownik() {
        return uzytkownik;
    }

    public void setUzytkownik(Uzytkownik uzytkownik) {
        this.uzytkownik = uzytkownik;
    }

    public Projekt getProjekt() {
        return projekt;
    }

    public void setProjekt(Projekt projekt) {
        this.projekt = projekt;
    }
}
