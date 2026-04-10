package controllers.models;



import javax.persistence.*;
import java.util.HashSet;
import java.util.Set;

@Entity
public class Uzytkownik {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idUzytkownik;
    @Column(nullable = false)
    private String login;

    private String passwordHash;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "idRola")
    private Rola rola;

    @Column(nullable = false)
    private String email;
    private String nazwisko;
    private String imie;

    @OneToMany(mappedBy = "uzytkownik")
    private Set<UzytkownikZadanie> zadania = new HashSet<>();

    @OneToMany(mappedBy = "uzytkownik")
    private Set<UzytkownikProjekt> projekty = new HashSet<>();

    public Uzytkownik() {
    }



    public Uzytkownik(String email, String imie, String nazwisko, String login, Rola rola) {
        this.email = email;
        this.imie = imie;
        this.nazwisko = nazwisko;
        this.login = login; // Dodajemy to pole
        this.rola = rola;
    }


    // Gettery i settery
    public Long getIdUzytkownik() {
        return idUzytkownik;
    }

    public void setIdUzytkownik(Long idUzytkownik) {
        this.idUzytkownik = idUzytkownik;
    }

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public Rola getRola() {
        return rola;
    }

    public void setRola(Rola rola) {
        this.rola = rola;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getNazwisko() {
        return nazwisko;
    }

    public void setNazwisko(String nazwisko) {
        this.nazwisko = nazwisko;
    }

    public String getImie() {
        return imie;
    }

    public void setImie(String imie) {
        this.imie = imie;
    }

    public Set<UzytkownikZadanie> getZadania() {
        return zadania;
    }

    public void setZadania(Set<UzytkownikZadanie> zadania) {
        this.zadania = zadania;
    }

    public Set<UzytkownikProjekt> getProjekty() {
        return projekty;
    }

    public void setProjekty(Set<UzytkownikProjekt> projekty) {
        this.projekty = projekty;
    }
}
