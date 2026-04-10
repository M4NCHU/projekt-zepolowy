package controllers.controller;

import controllers.models.Komentarz;
import controllers.models.Uzytkownik;
import controllers.models.Zadanie;
import controllers.repositories.KomentarzRepository;
import controllers.repositories.UzytkownikRepository;
import controllers.repositories.ZadanieRepository;
import controllers.view.CommentDTO;
import controllers.view.CommentDTOEdit;
import controllers.view.CommentDTOSelect;
import controllers.view.UserDTOSelect;
import org.json.JSONException;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/comment")
@CrossOrigin(origins = "http://localhost:3000")
public class ControllerComment {

    @Autowired
    KomentarzRepository komentarzRepository;
    @Autowired
    ZadanieRepository zadanieRepository;
    @Autowired
    UzytkownikRepository uzytkownikRepository;

    @RequestMapping(value = "/addComment", method = RequestMethod.POST)
    public String addComment(@RequestBody CommentDTO CommentDTO) {

        Komentarz komentarz=new Komentarz();
        komentarz.setKomentarz(CommentDTO.getKomentarz());
        komentarz.setData(CommentDTO.getDataDodania());

        Zadanie zadanie = zadanieRepository.findTaskByIdZadanie(CommentDTO.getIdZadanie()).orElse(null);
        if(zadanie == null)
        {
           return "Nie mozna znalezc zadania o podanym ID";
        }

        Uzytkownik uzytkownik = uzytkownikRepository.findUserByIdUzytkownik(CommentDTO.getIdUzytkownik());
        if(uzytkownik == null)
        {
            return "Nie mozna znalezc uzytkownika o podanym ID";
        }

        komentarz.setUzytkownik(uzytkownik);
        komentarz.setZadanie(zadanie);

        komentarzRepository.save(komentarz);

        return "Komentarz Dodany";
    }

    @DeleteMapping("/deleteComment/{id}")
    ResponseEntity<Void> deletecomment(@PathVariable Long id){

        boolean commentExist=komentarzRepository.existsById(id);
        if(!commentExist){
            return ResponseEntity.notFound().build();
        }

        komentarzRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/editcomment/{id}")
    public ResponseEntity<CommentDTOEdit> editComment(@PathVariable Long id, @RequestBody CommentDTOEdit commentDTOEdit){

        Komentarz komentarz=komentarzRepository.findById(id).get();

        komentarz.setKomentarz(commentDTOEdit.getKomentarz());

        komentarzRepository.save(komentarz);

        CommentDTOEdit editCommentDTOEdit=new CommentDTOEdit();
        editCommentDTOEdit.setKomentarz(commentDTOEdit.getKomentarz());

        return ResponseEntity.ok(editCommentDTOEdit);
    }

    @GetMapping("/getcomment/{idZadanie}")
    public List<CommentDTOSelect> getCommentByTask(@PathVariable Long idZadanie) {
        List<Komentarz> komentarze = komentarzRepository.findAllByZadanie_IdZadanie(idZadanie);
        List<CommentDTOSelect> commentDTOSelects = new ArrayList<>();
        for (Komentarz komentarz : komentarze) {
            CommentDTOSelect commentDTOSelect = new CommentDTOSelect();
            commentDTOSelect.setKomentarz(komentarz.getKomentarz());
            commentDTOSelect.setIdZadanie(komentarz.getZadanie().getIdZadanie());
            commentDTOSelects.add(commentDTOSelect);
        }
        return commentDTOSelects;
    }
}
