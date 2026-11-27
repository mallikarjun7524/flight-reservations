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
import com.coforge.frs.model.Airport;
import com.coforge.frs.service.AirportService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/frs/airports")
public class AirportController {

    private AirportService airportService;

    @Autowired
    public AirportController(AirportService airportService) {
        this.airportService = airportService;
    }

    @PostMapping
    public ResponseEntity<?> addAirport(@Valid @RequestBody Airport airport) {
        airportService.addAirport(airport);
        return new ResponseEntity<>("SUCCESS : Airport created successfully.", HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<?> getAllAirports() {
        List<Airport> airports = airportService.getAllAirports();
        return new ResponseEntity<>(airports, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getAirportById(@PathVariable int id) {
        Airport airport = airportService.getAirportById(id);
        return new ResponseEntity<>(airport, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateAirport(@PathVariable int id, @RequestBody Airport airport) {
        airportService.updateAirport(id, airport);
        return new ResponseEntity<>("SUCCESS : Airport updated successfully.", HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAirport(@PathVariable int id) {
        airportService.deleteAirport(id);
        return new ResponseEntity<>("SUCCESS : Airport deleted successfully.", HttpStatus.OK);
    }
}
