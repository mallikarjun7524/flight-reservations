package com.coforge.frs.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.coforge.frs.dto.FlightRequest;
import com.coforge.frs.exception.ResourceNotFoundException;
import com.coforge.frs.model.Airplane;
import com.coforge.frs.model.Airport;
import com.coforge.frs.model.Flight;
import com.coforge.frs.repo.AirplaneRepo;
import com.coforge.frs.repo.AirportRepo;
import com.coforge.frs.repo.FlightRepo;

@Service
public class FlightServiceImpl implements FlightService {

    private FlightRepo flightRepo;
    private AirportRepo airportRepo;
    private AirplaneRepo airplaneRepo;

    @Autowired
    public FlightServiceImpl(FlightRepo flightRepo, AirportRepo airportRepo, AirplaneRepo airplaneRepo) {
        this.flightRepo = flightRepo;
        this.airportRepo = airportRepo;
        this.airplaneRepo = airplaneRepo;
    }

    @Override
    public Flight addFlight(FlightRequest request) {
        Optional<Airport> sourceOpt = airportRepo.findById(request.getSourceAirportId());
        if (sourceOpt.isEmpty()) {
            throw new ResourceNotFoundException("Source Airport not found");
        }
        Airport source = sourceOpt.get();

        Optional<Airport> destOpt = airportRepo.findById(request.getDestinationAirportId());
        if (destOpt.isEmpty()) {
            throw new ResourceNotFoundException("Destination Airport not found");
        }
        Airport dest = destOpt.get();

        Optional<Airplane> airplaneOpt = airplaneRepo.findById(request.getAirplaneId());
        if (airplaneOpt.isEmpty()) {
            throw new ResourceNotFoundException("Airplane not found");
        }
        Airplane airplane = airplaneOpt.get();

        Flight flight = new Flight();
        flight.setFlightNumber(request.getFlightNumber());
        flight.setSourceAirport(source);
        flight.setDestinationAirport(dest);
        flight.setAirplane(airplane);
        flight.setDepartureTime(request.getDepartureTime());
        flight.setArrivalTime(request.getArrivalTime());
        flight.setEconomyFare(request.getEconomyFare());
        flight.setBusinessFare(request.getBusinessFare());
        flight.setFirstClassFare(request.getFirstClassFare());
        flight.setStatus(request.getStatus());
        flight.setRemainingBusinessSeats(airplane.getBusinessSeats());
        flight.setRemainingFirstClassSeats(airplane.getFirstClassSeats());
        flight.setRemainingEconomySeats(airplane.getEconomySeats());

        return flightRepo.save(flight);
    }

    @Override
    public List<Flight> getAllFlights() {
        return flightRepo.findAll();
    }

    @Override
    public Flight getFlightById(int id) {
        Optional<Flight> flightOpt = flightRepo.findById(id);
        if (flightOpt.isEmpty()) {
            throw new ResourceNotFoundException("Flight not found");
        }
        return flightOpt.get();
    }

    @Override
    public Flight updateFlight(int id, FlightRequest request) {
        Flight flight = getFlightById(id);

        Optional<Airport> sourceOpt = airportRepo.findById(request.getSourceAirportId());
        if (sourceOpt.isEmpty()) {
            throw new ResourceNotFoundException("Source Airport not found");
        }

        Optional<Airport> destOpt = airportRepo.findById(request.getDestinationAirportId());
        if (destOpt.isEmpty()) {
            throw new ResourceNotFoundException("Destination Airport not found");
        }

        Optional<Airplane> airplaneOpt = airplaneRepo.findById(request.getAirplaneId());
        if (airplaneOpt.isEmpty()) {
            throw new ResourceNotFoundException("Airplane not found");
        }

        flight.setFlightNumber(request.getFlightNumber());
        flight.setSourceAirport(sourceOpt.get());
        flight.setDestinationAirport(destOpt.get());
        flight.setAirplane(airplaneOpt.get());
        flight.setDepartureTime(request.getDepartureTime());
        flight.setArrivalTime(request.getArrivalTime());
        flight.setEconomyFare(request.getEconomyFare());
        flight.setBusinessFare(request.getBusinessFare());
        flight.setFirstClassFare(request.getFirstClassFare());
        flight.setStatus(request.getStatus());

        return flightRepo.save(flight);
    }

    @Override
    public void deleteFlight(int id) {
        Flight flight = getFlightById(id);
        flightRepo.delete(flight);
    }

    @Override
    public List<Flight> searchFlights(String sourceCity, String destCity) {
        Airport sourceAirport = airportRepo.findByCity(sourceCity);
        if (sourceAirport == null) {
            throw new ResourceNotFoundException("Source city airport not found: " + sourceCity);
        }

        Airport destAirport = airportRepo.findByCity(destCity);
        if (destAirport == null) {
            throw new ResourceNotFoundException("Destination city airport not found: " + destCity);
        }

        return flightRepo.searchFlights(sourceAirport.getAirportId(), destAirport.getAirportId());
    }

    @Override
    public Flight updateFlightStatus(int flightId, String status) {
        Optional<Flight> flightOpt = flightRepo.findById(flightId);
        if (flightOpt.isEmpty()) {
            throw new com.coforge.frs.exception.ResourceNotFoundException("Flight not found");
        }
        Flight flight = flightOpt.get();
        flight.setStatus(status);
        return flightRepo.save(flight);
    }
}