package com.coforge.frs.service;

import java.time.LocalDateTime;
import java.util.List;
import com.coforge.frs.dto.FlightRequest;
import com.coforge.frs.model.Flight;

public interface FlightService {
    Flight addFlight(FlightRequest request);
    List<Flight> getAllFlights();
    Flight getFlightById(int id);
    Flight updateFlight(int id, FlightRequest request);
    void deleteFlight(int id);
    List<Flight> searchFlights(String sourceCity, String destCity);
    Flight updateFlightStatus(int flightId, String status);
}
