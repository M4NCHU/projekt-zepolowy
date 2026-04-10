package controllers.view;


public class DeleteUserFromProjectDTO {
    private Long idProjektu;
    private Long idUzytkownika;

    // Getters and setters
    public Long getIdProjektu() {
        return idProjektu;
    }

    public void setIdProjektu(Long idProjektu) {
        this.idProjektu = idProjektu;
    }

    public Long getIdUzytkownika() {
        return idUzytkownika;
    }

    public void setIdUzytkownika(Long idUzytkownika) {
        this.idUzytkownika = idUzytkownika;
    }
}