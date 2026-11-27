package com.coforge.frs.controller;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.coforge.frs.dto.FlightRequest;
import com.coforge.frs.model.Flight;
import com.coforge.frs.service.FlightService;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/frs/flights")
public class FlightController {

    private FlightService flightService;

    @Autowired
    public FlightController(FlightService flightService) {
        this.flightService = flightService;
    }

    @PostMapping
    public ResponseEntity<?> addFlight(@RequestBody FlightRequest request) {
        flightService.addFlight(request);
        return new ResponseEntity<>("SUCCESS : Flight created successfully.", HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<?> getAllFlights() {
        List<Flight> flights = flightService.getAllFlights();
        return new ResponseEntity<>(flights, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getFlightById(@PathVariable int id) {
        Flight flight = flightService.getFlightById(id);
        return new ResponseEntity<>(flight, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateFlight(@PathVariable int id, @RequestBody FlightRequest request) {
        flightService.updateFlight(id, request);
        return new ResponseEntity<>("SUCCESS : Flight updated successfully.", HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteFlight(@PathVariable int id) {
        flightService.deleteFlight(id);
        return new ResponseEntity<>("SUCCESS : Flight deleted successfully.", HttpStatus.OK);
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchFlights(@RequestParam String sourceCity, @RequestParam String destCity) {
        List<Flight> flights = flightService.searchFlights(sourceCity, destCity);
        return new ResponseEntity<>(flights, HttpStatus.OK);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateFlightStatus(@PathVariable int id, @RequestBody String status) {
        flightService.updateFlightStatus(id, status);
        return new ResponseEntity<>("SUCCESS : Flight status updated.", HttpStatus.OK);
    }
}
