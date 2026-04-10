package controllers.controller;

import controllers.repositories.RaportRepository;
import controllers.view.RaportDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.logging.Logger;

@RestController
@CrossOrigin(origins = {"http://localhost:3000"})
@RequestMapping("/raport")
public class ControllerRaport {

    private static final Logger logger = Logger.getLogger(ControllerRaport.class.getName());

    @Autowired
    private RaportRepository raportRepository;

    @GetMapping("/getRaport/{idProjekt}")
    public ResponseEntity<List<RaportDTO>> getRaportByProjekt(@PathVariable Long idProjekt) {


        List<RaportDTO> raportyZadania = raportRepository.findZadaniaRaportByProjektId(idProjekt);

        List<RaportDTO> raportyKomentarze = raportRepository.findKomentarzeRaportByProjektId(idProjekt);

        List<RaportDTO> raporty = new ArrayList<>();
        raporty.addAll(raportyZadania);
        raporty.addAll(raportyKomentarze);

        return ResponseEntity.ok(raporty);
    }
}
