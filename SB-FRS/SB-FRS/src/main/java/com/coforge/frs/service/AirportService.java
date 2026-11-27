package com.coforge.frs.service;

import java.util.List;
import com.coforge.frs.model.Airport;

public interface AirportService {
    Airport addAirport(Airport airport);
    List<Airport> getAllAirports();
    Airport getAirportById(int id);
    Airport updateAirport(int id, Airport airport);
    void deleteAirport(int id);
}
