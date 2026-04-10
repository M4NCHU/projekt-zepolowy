package controllers;

import controllers.models.*;
import controllers.repositories.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationListener;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.event.ContextClosedEvent;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

@SpringBootApplication
public class Application implements CommandLineRunner {

    @Autowired
    private KomentarzRepository komentarzRepository;

    @Autowired
    private ProjektRepository projektRepository;

    @Autowired
    private RaportRepository raportRepository;

    @Autowired
    private RolaRepository rolaRepository;

    @Autowired
    private UzytkownikProjektRepository uzytkownikProjektRepository;

    @Autowired
    private UzytkownikRepository uzytkownikRepository;

    @Autowired
    private UzytkownikZadanieRepository uzytkownikZadanieRepository;

    @Autowired
    private ZadanieRepository zadanieRepository;

    public Application(KomentarzRepository komentarzRepository, ProjektRepository projektRepository, RaportRepository raportRepository, RolaRepository rolaRepository, UzytkownikProjektRepository uzytkownikProjektRepository,UzytkownikRepository uzytkownikRepository,UzytkownikZadanieRepository uzytkownikZadanieRepository,ZadanieRepository zadanieRepository) {
        this.komentarzRepository = komentarzRepository;
        this.projektRepository = projektRepository;
        this.raportRepository = raportRepository;
        this.rolaRepository = rolaRepository;
        this.uzytkownikProjektRepository = uzytkownikProjektRepository;
        this.uzytkownikRepository = uzytkownikRepository;
        this.uzytkownikZadanieRepository = uzytkownikZadanieRepository;
        this.zadanieRepository = zadanieRepository;
    }

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }

    @Override
    public void run(String... args) throws Exception {


        /*Rola adminRole = new Rola("ADMIN");
        Rola userRole = new Rola("USER");
        Rola liderRole = new Rola("LIDER");
        rolaRepository.save(adminRole);
        rolaRepository.save(userRole);
        rolaRepository.save(liderRole);


        Uzytkownik user1 = new Uzytkownik("user1@example.com", "John", "Doe", "user1", adminRole);
        Uzytkownik user2 = new Uzytkownik("user2@example.com", "Jane", "Smith", "user2", userRole);
        uzytkownikRepository.save(user1);
        uzytkownikRepository.save(user2);


        Projekt project1 = new Projekt("Sample Project", "This is a sample project description");
        projektRepository.save(project1);


        Zadanie task1 = new Zadanie("Sample Task 1", "This is a sample task", project1, "completed");
        Zadanie task2 = new Zadanie("Sample Task 2", "This is another sample task", project1, "in progress");
        zadanieRepository.save(task1);
        zadanieRepository.save(task2);


        UzytkownikZadanie uz1 = new UzytkownikZadanie();
        uz1.setUzytkownik(user1);
        uz1.setZadanie(task1);
        uzytkownikZadanieRepository.save(uz1);

        UzytkownikZadanie uz2 = new UzytkownikZadanie();
        uz2.setUzytkownik(user2);
        uz2.setZadanie(task2);
        uzytkownikZadanieRepository.save(uz2);


        Komentarz comment1 = new Komentarz("Sample comment 1", task1, user1);
        komentarzRepository.save(comment1);

        Komentarz comment2 = new Komentarz("Sample comment 2", task2, user2);
        komentarzRepository.save(comment2);*/

        System.out.println("Sample data added!");
    }


}
