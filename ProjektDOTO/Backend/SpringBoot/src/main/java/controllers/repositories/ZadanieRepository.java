package controllers.repositories;

import controllers.models.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ZadanieRepository extends JpaRepository<Zadanie, Long> {
    // Przykładowe zapytanie

    List<Zadanie> findByProjekt(Projekt projekt);
    Optional<Zadanie> findTaskByIdZadanie(long id_zadanie);
}
