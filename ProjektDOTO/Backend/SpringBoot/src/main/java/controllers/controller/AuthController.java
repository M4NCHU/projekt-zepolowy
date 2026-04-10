package controllers.controller;

import controllers.models.Uzytkownik;
import controllers.repositories.*;
import controllers.security.CustomUserDetailsService;
import controllers.security.JwtUtil;
import controllers.view.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.OPTIONS}, allowCredentials = "true")

public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    UzytkownikRepository uzytkownikRepository;

    @PostMapping("/authenticate")
    public ResponseEntity<?> createAuthenticationToken(@RequestBody LoginDTO authenticationRequest)
            throws AuthenticationException {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authenticationRequest.getLogin(), authenticationRequest.getPassword())
            );
        } catch (AuthenticationException e) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(authenticationRequest.getLogin());
        final String jwt = jwtUtil.generateToken(userDetails);

        return ResponseEntity.ok(new TokenDTO(jwt));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/admin-only")
    public ResponseEntity<String> adminOnlyEndpoint() {
        return ResponseEntity.ok("Ten endpoint jest dostępny tylko dla administratorów.");
    }

    @PreAuthorize("hasAuthority('USER')")
    @GetMapping("/user-only")
    public ResponseEntity<String> userOnlyEndpoint() {
        return ResponseEntity.ok("Ten endpoint jest dostępny tylko dla uzytkownikow.");
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        try {
            // Pobierz nazwę użytkownika z UserDetails
            String username = userDetails.getUsername();

            // Pobierz użytkownika z bazy danych na podstawie nazwy użytkownika
            Uzytkownik user = uzytkownikRepository.findByLogin(username);

            if (user == null) {
                return ResponseEntity.notFound().build(); // Użytkownik nie znaleziony
            }

            // Konwersja na UserDTOSelect
            UserDTOSelect userDTOSelect = new UserDTOSelect();
            userDTOSelect.setIdUzytkownik(user.getIdUzytkownik());
            userDTOSelect.setLogin(user.getLogin());
            userDTOSelect.setImie(user.getImie());
            userDTOSelect.setNazwisko(user.getNazwisko());
            userDTOSelect.setNazwaRola(user.getRola().getNazwa());

            return ResponseEntity.ok(userDTOSelect);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Wystąpił błąd podczas pobierania danych użytkownika.");
        }
    }

}

