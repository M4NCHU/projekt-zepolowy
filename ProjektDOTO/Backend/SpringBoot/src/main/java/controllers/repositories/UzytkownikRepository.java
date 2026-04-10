package controllers.repositories;

import controllers.models.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UzytkownikRepository extends JpaRepository<Uzytkownik, Long> {
    // Przykładowe zapytanie
    Uzytkownik findByEmail(String email);

    Uzytkownik findByLogin(String username);

    Uzytkownik findUserByIdUzytkownik(Long idUzytkownik);

    boolean existsByEmail(String email);

    boolean existsByLogin(String login);
}
