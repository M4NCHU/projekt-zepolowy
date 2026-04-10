package controllers.controller;

import controllers.models.*;
import controllers.repositories.*;
import controllers.view.*;
import org.json.JSONException;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.transaction.Transactional;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/projekt")
@CrossOrigin(origins = "http://localhost:3000")
public class ControllerProject {

    @Autowired
    ProjektRepository projectRepository;
    @Autowired
    UzytkownikRepository  uzytkownikRepository;
    @Autowired
    UzytkownikProjektRepository uzytkownikProjektRepository;
    @Autowired
    private RolaRepository rolaRepository;

    @Transactional
    @RequestMapping(value = "/addProjekt", method = RequestMethod.POST)
    public ResponseEntity<String> addProject(@RequestBody ProjektCreateDTO projektCreateDTO) {
        System.out.println("ProjektCreateDTO: " + projektCreateDTO);
        Projekt project = new Projekt(projektCreateDTO.getTytul(), projektCreateDTO.getOpis());
        project.setDataDodania(LocalDateTime.now());
        project.setDataZakonczenia(LocalDateTime.now());

        // Zapisujemy projekt, aby wygenerować idProjekt
        Projekt savedProject = projectRepository.save(project);

        Optional<Uzytkownik> optionalUzytkownik = uzytkownikRepository.findById(projektCreateDTO.getUzytkownikId());
        if (!optionalUzytkownik.isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Nie znaleziono użytkownika");
        } else {
            Uzytkownik uzytkownik = optionalUzytkownik.get();
            UzytkownikProjekt uzytkownikProjekt = new UzytkownikProjekt(uzytkownik, savedProject);
            uzytkownikProjektRepository.save(uzytkownikProjekt);
            return ResponseEntity.ok("Projekt dodany z użytkownikiem");
        }
    }




    //korekta
    @DeleteMapping("/deleteProjekt/{id}")
    ResponseEntity<Void> deleteProjekt(@PathVariable Long id) {


        boolean projektExist=projectRepository.existsById(id);
        if (!projektExist) {
            return ResponseEntity.notFound().build();
        }
        projectRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    //korekta
    @GetMapping("/getProjektByUser/{id}")
    public ResponseEntity<?> getProjektByUser(@PathVariable Long id) {
        List<UzytkownikProjekt> uzytkownikProjekty = uzytkownikProjektRepository.findAllByUzytkownik_IdUzytkownik(id);

        if (uzytkownikProjekty.isEmpty()) {
            return ResponseEntity.ok("Użytkownik nie ma przypisanego żadnego projektu");
        }

        List<ProjektDTO> projektyDTO = new ArrayList<>();

        for (UzytkownikProjekt uzytkownikProjekt : uzytkownikProjekty) {
            Projekt projekt = uzytkownikProjekt.getProjekt();
            ProjektDTO projektDTO = new ProjektDTO();
            projektDTO.setIdProjekt(projekt.getIdProjekt());
            projektDTO.setTytul(projekt.getTytul());
            projektDTO.setOpis(projekt.getOpis());
            projektDTO.setDataDodania(projekt.getDataDodania());
            projektDTO.setDataZakonczenia(projekt.getDataZakonczenia());
            projektyDTO.add(projektDTO);
        }

        return ResponseEntity.ok(projektyDTO);
    }

    @GetMapping("/ProjectDetails/{id}")
    public ResponseEntity<?> getProjektDetails(@PathVariable Long id) {
        Optional<Projekt> projekt = projectRepository.findById(id);
        if (projekt.isPresent()) {
            ProjektDTO projektDTO = new ProjektDTO();
            projektDTO.setIdProjekt(projekt.get().getIdProjekt());
            projektDTO.setTytul(projekt.get().getTytul());
            projektDTO.setOpis(projekt.get().getOpis());
            projektDTO.setDataDodania(projekt.get().getDataDodania());
            projektDTO.setDataZakonczenia(projekt.get().getDataZakonczenia());

            return ResponseEntity.ok(projektDTO);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    //korekta
    @PutMapping("/editProjekt/{id}")
    public ResponseEntity<String> editProjekt(@PathVariable Long id, @RequestBody ProjectDTOEdit projektDTO) {
        Optional<Projekt> optionalProjekt = projectRepository.findById(id);

        if (!optionalProjekt.isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Projekt nie znaleziony");
        }

        Projekt projekt = optionalProjekt.get();
        projekt.setOpis(projektDTO.getOpis());
        projekt.setTytul(projektDTO.getTytul());
        projectRepository.save(projekt);

        return ResponseEntity.ok("Projekt zaktualizowany");
    }

    @RequestMapping(value = "/add_user_project", method = RequestMethod.POST)
    public ResponseEntity<String> addUserProject(@RequestBody AddUserToProjectDTO dto) {
        Optional<Projekt> projekt = projectRepository.findById(dto.getIdProjektu());
        Optional<Uzytkownik> uzytkownik = uzytkownikRepository.findById(dto.getIdUzytkownika());

        if (!projekt.isPresent() || !uzytkownik.isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Projekt lub użytkownik nie znaleziony");
        }

        UzytkownikProjekt uzytkownicy = new UzytkownikProjekt();
        uzytkownicy.setProjekt(projekt.get());
        uzytkownicy.setUzytkownik(uzytkownik.get());
        uzytkownikProjektRepository.save(uzytkownicy);

        return ResponseEntity.ok("Użytkownik dodany do projektu");
    }


    @RequestMapping(value = "/delete_user_project", method = RequestMethod.POST)
    public ResponseEntity<String> deleteUserProject(@RequestBody DeleteUserFromProjectDTO dto) {
        Optional<Projekt> projekt = projectRepository.findById(dto.getIdProjektu());
        if (!projekt.isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Projekt nie znaleziony");
        }

        Set<UzytkownikProjekt> uzytkownicy = projekt.get().getUzytkownicyProjekty();
        uzytkownicy.stream()
                .filter(up -> up.getUzytkownik().getIdUzytkownik().equals(dto.getIdUzytkownika()))
                .findFirst()
                .ifPresent(uzytkownikProjektRepository::delete);

        return ResponseEntity.ok("Użytkownik usunięty z projektu");
    }


    //korekta
    @GetMapping("/getUzytkownikByProjekt/{id}")
    public ResponseEntity<List<UserDTOSelect>> getUzytkownikByProjekt(@PathVariable Long id) {
        List<UzytkownikProjekt> uzytkownikProjekty = uzytkownikProjektRepository.findAllByProjekt_IdProjekt(id);
        List<UserDTOSelect> uzytkownicyDTO = new ArrayList<>();

        for (UzytkownikProjekt uzytkownikProjekt : uzytkownikProjekty) {
            Uzytkownik uzytkownik = uzytkownikProjekt.getUzytkownik();
            UserDTOSelect uzytkownikDTO = new UserDTOSelect();
            uzytkownikDTO.setIdUzytkownik(uzytkownik.getIdUzytkownik());
            uzytkownikDTO.setLogin(uzytkownik.getLogin());
            uzytkownikDTO.setNazwisko(uzytkownik.getNazwisko());
            uzytkownikDTO.setImie(uzytkownik.getImie());
            //szukanie roli
            Rola rola = rolaRepository.findById(uzytkownik.getRola().getIdRola()).get();
            uzytkownikDTO.setNazwaRola(rola.getNazwa());
            uzytkownicyDTO.add(uzytkownikDTO);
        }

        return ResponseEntity.ok(uzytkownicyDTO);
    }



}
