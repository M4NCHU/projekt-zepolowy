package controllers.repositories;

import controllers.models.Komentarz;
import controllers.models.Zadanie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface KomentarzRepository extends JpaRepository<Komentarz, Long> {
    List<Komentarz> findAllByZadanie_IdZadanie(Long idZadanie);
}

