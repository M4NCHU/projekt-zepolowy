package controllers.models;



import javax.persistence.*;

@Entity
public class UzytkownikZadanie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idUzytkownik")
    private Uzytkownik uzytkownik;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idZadanie")
    private Zadanie zadanie;

    public UzytkownikZadanie() {}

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

    public Zadanie getZadanie() {
        return zadanie;
    }

    public void setZadanie(Zadanie zadanie) {
        this.zadanie = zadanie;
    }
}