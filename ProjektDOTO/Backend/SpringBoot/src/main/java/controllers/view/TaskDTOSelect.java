package controllers.view;

import controllers.models.Zadanie;
import controllers.models.UzytkownikZadanie;
import controllers.models.Uzytkownik;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

public class TaskDTOSelect {
    private Long idZadanie;
    private String tytul;
    private String opis;
    private String status;
    private LocalDateTime dataDodania;
    private LocalDateTime dataZakonczenia;
    private Integer priorytet;
    private Long idProjekt;
    private Set<TaskDTOUser> uzytkownicy;

    // Gettery i settery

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

    public Long getIdProjekt() {
        return idProjekt;
    }

    public void setIdProjekt(Long idProjekt) {
        this.idProjekt = idProjekt;
    }

    public Set<TaskDTOUser> getUzytkownicy() {
        return uzytkownicy;
    }

    public void setUzytkownicy(Set<TaskDTOUser> uzytkownicy) {
        this.uzytkownicy = uzytkownicy;
    }

    public static TaskDTOSelect mapToTaskDTOSelect(Zadanie zadanie) {
        TaskDTOSelect taskDTOSelect = new TaskDTOSelect();
        taskDTOSelect.setIdZadanie(zadanie.getIdZadanie());
        taskDTOSelect.setTytul(zadanie.getTytul());
        taskDTOSelect.setOpis(zadanie.getOpis());
        taskDTOSelect.setStatus(zadanie.getStatus());
        taskDTOSelect.setDataDodania(zadanie.getDataDodania());
        taskDTOSelect.setDataZakonczenia(zadanie.getDataZakonczenia());
        taskDTOSelect.setPriorytet(zadanie.getPriorytet());
        taskDTOSelect.setIdProjekt(zadanie.getProjekt().getIdProjekt());
        taskDTOSelect.setUzytkownicy(zadanie.getUzytkownikZadania().stream()
                .map(uzytkownikZadanie -> {
                    TaskDTOUser userDTO = new TaskDTOUser();
                    Uzytkownik uzytkownik = uzytkownikZadanie.getUzytkownik();
                    userDTO.setIdUzytkownik(uzytkownik.getIdUzytkownik());
                    userDTO.setImie(uzytkownik.getImie());
                    userDTO.setNazwisko(uzytkownik.getNazwisko());
                    return userDTO;
                })
                .collect(Collectors.toSet()));
        return taskDTOSelect;
    }
}
