package controllers.view;

import java.time.LocalDateTime;

public class CommentDTO {

    private String komentarz;

    private LocalDateTime data;

    private Long idZadanie;

    private Long idUzytkownik;

    public String getKomentarz() {return komentarz;}

    public void setKomentarz(String komentarz) {this.komentarz = komentarz;}

    public LocalDateTime getDataDodania() {return data;}

    public void setDataDodania(LocalDateTime data) {this.data = data;}

    public Long getIdZadanie() {return idZadanie;}

    public void setIdZadanie(Long idZadanie) {this.idZadanie= idZadanie;}

    public Long getIdUzytkownik() {return idUzytkownik;}

    public void setIdUzytkownik(Long idUzytkownik) {this.idUzytkownik= idUzytkownik;}
}
