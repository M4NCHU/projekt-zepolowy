package controllers.repositories;

import controllers.models.Komentarz;
import controllers.models.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
public interface ProjektRepository extends JpaRepository<Projekt, Long> {
    // Przykładowe zapytanie
    Optional<Projekt> findProjectByIdProjekt(Long idProjekt);
}
