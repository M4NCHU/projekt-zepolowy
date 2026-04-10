package controllers.repositories;

import controllers.models.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UzytkownikZadanieRepository extends JpaRepository<UzytkownikZadanie, Long> {
    @Query(value = "SELECT * FROM uzytkownik_zadanie WHERE id_zadanie = :zadanieId AND id_uzytkownik = :uzytkownikId", nativeQuery = true)
    Optional<UzytkownikZadanie> findByZadanieIdAndUzytkownikId(Long zadanieId, Long uzytkownikId);
    // Dodatkowe zapytania, jeśli potrzebujesz
}
