package controllers.controller;

import controllers.models.Rola;
import controllers.models.Uzytkownik;
import controllers.repositories.RolaRepository;
import controllers.repositories.UzytkownikRepository;
import controllers.view.UserDTO;
import controllers.view.UserDTOEdit;
import controllers.view.UserDTOSelect;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/uzytkownicy")
@CrossOrigin(origins = "http://localhost:3000")
public class ControllerUser {

    @Autowired
    private RolaRepository rolaRepository;
    @Autowired
    private UzytkownikRepository uzytkownikRepository;

    private final BCryptPasswordEncoder passwordEncoder;

    public ControllerUser(BCryptPasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }


    @RequestMapping(value = "/adduser", method = RequestMethod.POST)
    public ResponseEntity<String> addUser(@RequestBody UserDTO userDTO) {

        if (uzytkownikRepository.existsByEmail(userDTO.getEmail()) || uzytkownikRepository.existsByLogin(userDTO.getLogin())) {
            return ResponseEntity.badRequest().body("Użytkownik o podanym emailu lub loginie już istnieje!");
        }

        // Walidacja puste miejsce
        if (isEmpty(userDTO.getLogin()) || isEmpty(userDTO.getPasswordHash()) ||
                isEmpty(userDTO.getEmail()) || isEmpty(userDTO.getNazwisko()) ||
                isEmpty(userDTO.getImie())) {
            return ResponseEntity.badRequest().body("Nie wszystkie pola zostały wypełnione");
        }

        // Walidacja Email
        if (!isValidEmail(userDTO.getEmail())) {
            return ResponseEntity.badRequest().body("Nieprawidłowy format adresu email");
        }

        // Walidacja hasla 8 znakow
        if (userDTO.getPasswordHash().length() < 8) {
            return ResponseEntity.badRequest().body("Hasło musi mieć co najmniej 8 znaków");
        }

        // Hashuj hasło
        String hashedPassword = passwordEncoder.encode(userDTO.getPasswordHash());

        // Stworz obiekt usera
        Uzytkownik uzytkownik = new Uzytkownik();
        uzytkownik.setLogin(userDTO.getLogin());
        uzytkownik.setPasswordHash(hashedPassword);
        uzytkownik.setEmail(userDTO.getEmail());
        uzytkownik.setNazwisko(userDTO.getNazwisko());
        uzytkownik.setImie(userDTO.getImie());

        // ustaw role na id 2
        Rola rola = new Rola();
        rola.setIdRola(2L);
        uzytkownik.setRola(rola);

        // zapisz usera w bazie
        uzytkownikRepository.save(uzytkownik);

        return ResponseEntity.ok().body("Użytkownik Stworzony");
    }


    @RequestMapping(value = "/addlider", method = RequestMethod.POST)
    public ResponseEntity<String> addLider(@RequestBody UserDTO userDTO) {

        if (uzytkownikRepository.existsByEmail(userDTO.getEmail()) || uzytkownikRepository.existsByLogin(userDTO.getLogin())) {
            return ResponseEntity.badRequest().body("Użytkownik o podanym emailu lub loginie już istnieje!");
        }

        // Walidacja puste miejsce
        if (isEmpty(userDTO.getLogin()) || isEmpty(userDTO.getPasswordHash()) ||
                isEmpty(userDTO.getEmail()) || isEmpty(userDTO.getNazwisko()) ||
                isEmpty(userDTO.getImie())) {
            return ResponseEntity.badRequest().body("Nie wszystkie pola zostały wypełnione");
        }

        // Walidacja Email
        if (!isValidEmail(userDTO.getEmail())) {
            return ResponseEntity.badRequest().body("Nieprawidłowy format adresu email");
        }

        // Walidacja hasla 8 znakow
        if (userDTO.getPasswordHash().length() < 8) {
            return ResponseEntity.badRequest().body("Hasło musi mieć co najmniej 8 znaków");
        }

        // Hashuj hasło
        String hashedPassword = passwordEncoder.encode(userDTO.getPasswordHash());

        // Stworz obiekt usera
        Uzytkownik uzytkownik = new Uzytkownik();
        uzytkownik.setLogin(userDTO.getLogin());
        uzytkownik.setPasswordHash(hashedPassword);
        uzytkownik.setEmail(userDTO.getEmail());
        uzytkownik.setNazwisko(userDTO.getNazwisko());
        uzytkownik.setImie(userDTO.getImie());

        // ustaw role na id 3
        Rola rola = new Rola();
        rola.setIdRola(3L);
        uzytkownik.setRola(rola);

        // zapisz usera w bazie
        uzytkownikRepository.save(uzytkownik);

        return ResponseEntity.ok().body("Użytkownik Stworzony");
    }

    @RequestMapping(value = "/addadmin", method = RequestMethod.POST)
    public ResponseEntity<String> addAdmin(@RequestBody UserDTO userDTO) {

        if (uzytkownikRepository.existsByEmail(userDTO.getEmail()) || uzytkownikRepository.existsByLogin(userDTO.getLogin())) {
            return ResponseEntity.badRequest().body("Użytkownik o podanym emailu lub loginie już istnieje!");
        }

        // Walidacja puste miejsce
        if (isEmpty(userDTO.getLogin()) || isEmpty(userDTO.getPasswordHash()) ||
                isEmpty(userDTO.getEmail()) || isEmpty(userDTO.getNazwisko()) ||
                isEmpty(userDTO.getImie())) {
            return ResponseEntity.badRequest().body("Nie wszystkie pola zostały wypełnione");
        }

        // Walidacja Email
        if (!isValidEmail(userDTO.getEmail())) {
            return ResponseEntity.badRequest().body("Nieprawidłowy format adresu email");
        }

        // Walidacja hasla 8 znakow
        if (userDTO.getPasswordHash().length() < 8) {
            return ResponseEntity.badRequest().body("Hasło musi mieć co najmniej 8 znaków");
        }

        // Hashuj hasło
        String hashedPassword = passwordEncoder.encode(userDTO.getPasswordHash());

        // Stworz obiekt usera
        Uzytkownik uzytkownik = new Uzytkownik();
        uzytkownik.setLogin(userDTO.getLogin());
        uzytkownik.setPasswordHash(hashedPassword);
        uzytkownik.setEmail(userDTO.getEmail());
        uzytkownik.setNazwisko(userDTO.getNazwisko());
        uzytkownik.setImie(userDTO.getImie());

        // ustaw role na id 1
        Rola rola = new Rola();
        rola.setIdRola(1L);
        uzytkownik.setRola(rola);

        // zapisz usera w bazie
        uzytkownikRepository.save(uzytkownik);

        return ResponseEntity.ok().body("Użytkownik Stworzony");
    }

    @GetMapping("/lista")
    //@PreAuthorize("isAuthenticated()")
    public List<UserDTOSelect> getUserList() {

        // Wszystkie osoby z Repository
        List<Uzytkownik> users = uzytkownikRepository.findAll();

        // Konwersja Userów dla widoku userDTOSelect
        List<UserDTOSelect> userDTOSelects = new ArrayList<>();
        for (Uzytkownik user : users) {
            UserDTOSelect userDTOSelect = new UserDTOSelect();
            userDTOSelect.setIdUzytkownik(user.getIdUzytkownik());
            userDTOSelect.setLogin(user.getLogin());
            userDTOSelect.setImie(user.getImie());
            userDTOSelect.setNazwisko(user.getNazwisko());

            //szukanie roli
            Rola rola = rolaRepository.findById(user.getRola().getIdRola()).get();
            userDTOSelect.setNazwaRola(rola.getNazwa());

            userDTOSelects.add(userDTOSelect);
        }

        return userDTOSelects;
    }

    @PutMapping("/edit/{id}")
    public ResponseEntity<UserDTOEdit> editUser(@PathVariable Long id, @RequestBody UserDTOEdit userDTOEdit) {

        // szukanie usera do edycji
        Uzytkownik user = uzytkownikRepository.findById(id).get();

        // aktualizacja
        user.setLogin(userDTOEdit.getLogin());
        user.setImie(userDTOEdit.getImie());
        user.setNazwisko(userDTOEdit.getNazwisko());

        // zapisanie w bazie
        uzytkownikRepository.save(user);

        // konwerjsa dla widoku DTOEDIt
        UserDTOEdit editedUserDTOEdit = new UserDTOEdit();
        editedUserDTOEdit.setLogin(user.getLogin());
        editedUserDTOEdit.setImie(user.getImie());
        editedUserDTOEdit.setNazwisko(user.getNazwisko());

        return ResponseEntity.ok(editedUserDTOEdit);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {

        // sprawdzenie czy istnieje user
        boolean userExists = uzytkownikRepository.existsById(id);
        if (!userExists) {
            return ResponseEntity.notFound().build();
        }

        //usuwanie z bazy
        uzytkownikRepository.deleteById(id);

        return ResponseEntity.ok().build();
    }

    private boolean isEmpty(String value) {
        return value == null || value.trim().isEmpty();
    }

    private boolean isValidEmail(String email) {
        String regex = "^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$";
        return email.matches(regex);
    }
}
