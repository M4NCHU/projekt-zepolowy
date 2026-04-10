package controllers.repositories;

import controllers.models.Raport;
import controllers.view.RaportDTO;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RaportRepository extends JpaRepository<Raport, Long> {
    @Query("SELECT new controllers.view.RaportDTO(z.tytul, u.login, z.dataDodania, z.status) " +
            "FROM Zadanie z JOIN z.uzytkownikZadania uz JOIN uz.uzytkownik u " +
            "WHERE z.projekt.idProjekt = :idProjekt")
    List<RaportDTO> findZadaniaRaportByProjektId(Long idProjekt);

    @Query("SELECT new controllers.view.RaportDTO(k.zadanie.tytul, k.uzytkownik.login, k.data, 'Dodanie komentarza') " +
            "FROM Komentarz k " +
            "WHERE k.zadanie.projekt.idProjekt = :idProjekt")
    List<RaportDTO> findKomentarzeRaportByProjektId(Long idProjekt);
}
