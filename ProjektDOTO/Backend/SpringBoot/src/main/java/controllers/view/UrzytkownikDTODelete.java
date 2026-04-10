package controllers.view;

import controllers.models.Projekt;
import controllers.models.Uzytkownik;

import javax.persistence.*;

public class UrzytkownikDTODelete {

        private Long id;

        private Uzytkownik uzytkownik;


        private Projekt projekt;

        public UrzytkownikDTODelete() {}

        // Gettery i settery
        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public Uzytkownik getUzytkownik() {
            return uzytkownik;
        }

        public void setUzytkownik(Uzytkownik uzytkownik) {
            this.uzytkownik = uzytkownik;
        }

        public Projekt getProjekt() {
            return projekt;
        }

        public void setProjekt(Projekt projekt) {
            this.projekt = projekt;
        }
    }


