package controllers.repositories;

import controllers.models.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UzytkownikProjektRepository extends JpaRepository<UzytkownikProjekt, Long> {
    List<UzytkownikProjekt> findAllByUzytkownik_IdUzytkownik(Long idUzytkownik);

    List<UzytkownikProjekt> findAllByProjekt_IdProjekt(Long idProjekt);
    // Dodatkowe zapytania, jeśli potrzebujesz
}
