package com.coforge.frs.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.coforge.frs.exception.ResourceNotFoundException;
import com.coforge.frs.model.Airport;
import com.coforge.frs.repo.AirportRepo;

@Service
public class AirportServiceImpl implements AirportService {

    private AirportRepo airportRepo;

    @Autowired
    public AirportServiceImpl(AirportRepo airportRepo) {
        this.airportRepo = airportRepo;
    }

    @Override
    public Airport addAirport(Airport airport) {
        return airportRepo.save(airport);
    }

    @Override
    public List<Airport> getAllAirports() {
        return airportRepo.findAll();
    }

    @Override
    public Airport getAirportById(int id) {
      Optional<Airport> opt = airportRepo.findById(id);
        if (opt.isEmpty()) {
            throw new ResourceNotFoundException("Airport not found");
        }
        return opt.get();
    }

    @Override
    public Airport updateAirport(int id, Airport airport) {
        Airport existing = getAirportById(id);
        existing.setAirportName(airport.getAirportName());
        existing.setCity(airport.getCity());
        existing.setAirportCode(airport.getAirportCode());
        return airportRepo.save(existing);
    }

    @Override
    public void deleteAirport(int id) {
        Airport airport = getAirportById(id);
        airportRepo.delete(airport);
    }
}
