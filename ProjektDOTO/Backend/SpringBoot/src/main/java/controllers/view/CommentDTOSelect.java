package controllers.view;

import controllers.models.Komentarz;

public class CommentDTOSelect {

    private String komentarz;

    private Long idZadanie;

    public String getKomentarz(){return komentarz;}

    public void setKomentarz(String komentarz) {this.komentarz = komentarz;}

    public Long getIdZadanie(){return idZadanie;}

    public void setIdZadanie(Long idZadanie) {this.idZadanie = idZadanie;}

}
