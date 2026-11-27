package com.coforge.frs.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.coforge.frs.model.Airplane;
import com.coforge.frs.service.AirplaneService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/frs/airplanes")
public class AirplaneController {

    private AirplaneService airplaneService;

    @Autowired
    public AirplaneController(AirplaneService airplaneService) {
        this.airplaneService = airplaneService;
    }

    @PostMapping
    public ResponseEntity<?> addAirplane(@Valid @RequestBody Airplane airplane) {
        airplaneService.addAirplane(airplane);
        return new ResponseEntity<>("SUCCESS : Airplane created successfully.", HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<?> getAllAirplanes() {
        List<Airplane> airplanes = airplaneService.getAllAirplanes();
        return new ResponseEntity<>(airplanes, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getAirplaneById(@PathVariable int id) {
        Airplane airplane = airplaneService.getAirplaneById(id);
        return new ResponseEntity<>(airplane, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateAirplane(@PathVariable int id, @RequestBody Airplane airplane) {
        airplaneService.updateAirplane(id, airplane);
        return new ResponseEntity<>("SUCCESS : Airplane updated successfully.", HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAirplane(@PathVariable int id) {
        airplaneService.deleteAirplane(id);
        return new ResponseEntity<>("SUCCESS : Airplane deleted successfully.", HttpStatus.OK);
    }
}
