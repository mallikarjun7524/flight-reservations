package com.coforge.frs.service;

import java.util.List;
import com.coforge.frs.model.Airplane;

public interface AirplaneService {
    Airplane addAirplane(Airplane airplane);
    List<Airplane> getAllAirplanes();
    Airplane getAirplaneById(int id);
    Airplane updateAirplane(int id, Airplane airplane);
    void deleteAirplane(int id);
}
