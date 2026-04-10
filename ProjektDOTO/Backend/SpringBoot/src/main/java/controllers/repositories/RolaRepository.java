
package controllers.repositories;

import controllers.models.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RolaRepository extends JpaRepository<Rola, Long> {
    // Możesz tutaj dodać własne metody zapytań
}
