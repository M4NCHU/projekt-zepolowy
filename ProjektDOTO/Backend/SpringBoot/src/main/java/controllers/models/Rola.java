package controllers.models;
import javax.persistence.*;
import java.util.HashSet;
import java.util.Set;

@Entity
public class Rola {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idRola;
    @Column(nullable = false)
    private String nazwa;

    @OneToMany(mappedBy = "rola", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Uzytkownik> uzytkownicy = new HashSet<>();

    public Rola() {
    }
    public Rola(String admin) {
        this.nazwa=admin;
    }

    // Gettery i settery
    public Long getIdRola() {
        return idRola;
    }

    public void setIdRola(Long idRola) {
        this.idRola = idRola;
    }

    public String getNazwa() {
        return nazwa;
    }

    public void setNazwa(String nazwa) {
        this.nazwa = nazwa;
    }

    public Set<Uzytkownik> getUzytkownicy() {
        return uzytkownicy;
    }

    public void setUzytkownicy(Set<Uzytkownik> uzytkownicy) {
        this.uzytkownicy = uzytkownicy;
    }
}