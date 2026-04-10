package controllers.models;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Komentarz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idKomentarz;
    @Column(nullable = false)
    private String komentarz;
    private LocalDateTime data;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idZadanie")
    private Zadanie zadanie;




    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idUzytkownik")
    private Uzytkownik uzytkownik;

    public Komentarz() {
    }
    public Komentarz(String komentarz, Zadanie zadanie, Uzytkownik uzytkownik) {
        this.komentarz = komentarz;
        this.zadanie = zadanie;
        this.uzytkownik = uzytkownik;
    }

    // Gettery i settery
    public Long getIdKomentarz() {
        return idKomentarz;
    }

    public void setIdKomentarz(Long idKomentarz) {
        this.idKomentarz = idKomentarz;
    }

    public String getKomentarz() {
        return komentarz;
    }

    public void setKomentarz(String komentarz) {
        this.komentarz = komentarz;
    }

    public LocalDateTime getData() {
        return data;
    }

    public void setData(LocalDateTime data) {
        this.data = data;
    }

    public Zadanie getZadanie() {
        return zadanie;
    }

    public Uzytkownik getUzytkownik() { return uzytkownik; }

    public void setUzytkownik(Uzytkownik uzytkownik) { this.uzytkownik = uzytkownik; }

    public void setZadanie(Zadanie zadanie) {
        this.zadanie = zadanie;
    }

}


