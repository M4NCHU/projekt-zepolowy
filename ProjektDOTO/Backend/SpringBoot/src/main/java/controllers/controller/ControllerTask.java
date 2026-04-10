package controllers.controller;

import controllers.models.Projekt;
import controllers.models.Uzytkownik;
import controllers.models.UzytkownikZadanie;
import controllers.models.Zadanie;
import controllers.repositories.ProjektRepository;
import controllers.repositories.UzytkownikRepository;
import controllers.repositories.UzytkownikZadanieRepository;
import controllers.repositories.ZadanieRepository;
import controllers.view.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/task")
@CrossOrigin(origins = "http://localhost:3000")
public class ControllerTask {

    @Autowired
    private UzytkownikRepository uzytkownikRepository;
    @Autowired
    private ZadanieRepository zadanieRepository;
    @Autowired
    private ProjektRepository projektRepository;
    @Autowired
    private UzytkownikZadanieRepository uzytkownikZadanieRepository;

    @RequestMapping(value = "/addtask", method = RequestMethod.POST)
    public String addTask(@RequestBody TaskCreateDTO taskDTO) {



        Zadanie zadanie = new Zadanie();
        zadanie.setTytul(taskDTO.getTytul());
        zadanie.setOpis(taskDTO.getOpis());
        zadanie.setStatus(taskDTO.getStatus());
        zadanie.setDataDodania(LocalDateTime.now());
        zadanie.setDataZakonczenia(LocalDateTime.now());
        zadanie.setPriorytet(taskDTO.getPriorytet());



        Projekt projekt = projektRepository.findProjectByIdProjekt(taskDTO.getIdProjekt()).orElse(null);
        if (projekt == null) {
            return "Nie można znaleźć projektu o podanym ID";
        }

        zadanie.setProjekt(projekt);

        zadanieRepository.save(zadanie);

        return "Zadanie Dodane";
    }

    @PutMapping(value = "/edittask/{id}")
    public ResponseEntity<TaskDTOEdit> editTask(@PathVariable Long id, @RequestBody TaskDTOEdit taskDTOEdit) {

        Zadanie zadanie = zadanieRepository.findById(id).get();

        zadanie.setTytul(taskDTOEdit.getTytul());
        zadanie.setOpis(taskDTOEdit.getOpis());
        zadanie.setStatus(taskDTOEdit.getStatus());
        zadanie.setDataZakonczenia(taskDTOEdit.getDataZakonczenia());
        zadanie.setPriorytet(taskDTOEdit.getPriorytet());

        zadanieRepository.save(zadanie);

        TaskDTOEdit editTaskDTOEdit = new TaskDTOEdit();
        editTaskDTOEdit.setTytul(zadanie.getTytul());
        editTaskDTOEdit.setOpis(zadanie.getOpis());
        editTaskDTOEdit.setStatus(zadanie.getStatus());
        editTaskDTOEdit.setDataZakonczenia(zadanie.getDataZakonczenia());
        editTaskDTOEdit.setPriorytet(zadanie.getPriorytet());

        return ResponseEntity.ok(editTaskDTOEdit);
    }

    @DeleteMapping(value = "/deletetask/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        if (!zadanieRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        zadanieRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping(value = "/gettask/{idProjekt}")
    public List<TaskDTOSelect> getTaskByProject(@PathVariable Long idProjekt) {
        Optional<Projekt> projektOptional = projektRepository.findById(idProjekt);
        if (projektOptional.isPresent()) {
            Projekt projekt = projektOptional.get();
            List<Zadanie> zadania = zadanieRepository.findByProjekt(projekt);
            return zadania.stream().map(TaskDTOSelect::mapToTaskDTOSelect).collect(Collectors.toList());
        } else {
            // Obsługa braku znalezienia projektu o danym ID
            return Collections.emptyList();
        }
    }

    @PutMapping(value = "/add_user_task/{id}")
    public ResponseEntity<String> addUserTask(@PathVariable Long id, @RequestBody TaskDTOAddUser taskDTO) {

        if (!zadanieRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        Zadanie zadanie = zadanieRepository.findById(id).orElse(null);
        if (zadanie == null) {
            return ResponseEntity.notFound().build();
        }

        Uzytkownik user = uzytkownikRepository.findById(taskDTO.getIdUzytkownik()).orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest().body("Podany użytkownik nie istnieje.");
        }

        // Sprawdzamy, czy użytkownik już jest przypisany do tego zadania
        for (UzytkownikZadanie uzytkownikZadanie : zadanie.getUzytkownikZadania()) {
            if (uzytkownikZadanie.getUzytkownik().equals(user)) {
                // Jeśli użytkownik jest już przypisany do zadania, zwracamy odpowiednią odpowiedź
                return ResponseEntity.badRequest().body("Podany użytkownik jest już przypisany do tego zadania.");
            }
        }

        // Tworzymy obiekt powiązania między użytkownikiem a zadaniem
        UzytkownikZadanie uzytkownikZadanie = new UzytkownikZadanie();
        uzytkownikZadanie.setUzytkownik(user);
        uzytkownikZadanie.setZadanie(zadanie);

        // Dodajemy nowe powiązanie do zbioru użytkowników zadania
        zadanie.getUzytkownikZadania().add(uzytkownikZadanie);


        // Zapisujemy zmiany
        zadanieRepository.save(zadanie);

        // Zapisujemy nowe powiązanie w repozytorium użytkownik-zadanie
        uzytkownikZadanieRepository.save(uzytkownikZadanie);

        TaskDTOAddUser addUserTaskDTOEdit = new TaskDTOAddUser();
        addUserTaskDTOEdit.setIdUzytkownik(user.getIdUzytkownik());

        return ResponseEntity.ok("Użytkownik został pomyślnie przypisany do zadania.");
    }

    @DeleteMapping(value = "/delete_user_task/{id}")
    public ResponseEntity<String> deleteUserTask(@PathVariable Long id, @RequestBody TaskDTODeleteUser taskDTO) {
        // Sprawdzenie, czy zadanie istnieje
        if (!zadanieRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        // Pobranie zadania na podstawie ID
        Zadanie zadanie = zadanieRepository.findById(id).orElse(null);
        if (zadanie == null) {
            return ResponseEntity.notFound().build();
        }

        Long uzytkownikId = taskDTO.getUzytkownikId();

        Optional<UzytkownikZadanie> uzytkownikZadanieo = uzytkownikZadanieRepository.findByZadanieIdAndUzytkownikId(id, uzytkownikId);


        // Sprawdzenie, czy użytkownik jest przypisany do tego zadania
        if (uzytkownikZadanieo.isPresent()) {
            UzytkownikZadanie uzytkownikZadanie = uzytkownikZadanieo.get();
            uzytkownikZadanieRepository.deleteById(uzytkownikZadanie.getId()); // Usunięcie użytkownika z zadania

            return ResponseEntity.ok("Usunięto użytkownika z zadania.");
        } else {
            return ResponseEntity.badRequest().body("Podany użytkownik nie jest przypisany do tego zadania.");
        }

    }

}
