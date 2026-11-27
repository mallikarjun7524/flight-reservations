package com.coforge.frs.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.coforge.frs.model.Airplane;
import com.coforge.frs.repo.AirplaneRepo;

@Service
public class AirplaneServiceImpl implements AirplaneService {

    private AirplaneRepo airplaneRepo;

    @Autowired
    public AirplaneServiceImpl(AirplaneRepo airplaneRepo) {
        this.airplaneRepo = airplaneRepo;
    }

    @Override
    public Airplane addAirplane(Airplane airplane) {
        return airplaneRepo.save(airplane);
    }

    @Override
    public List<Airplane> getAllAirplanes() {
        return airplaneRepo.findAll();
    }

    @Override
    public Airplane getAirplaneById(int id) {
        java.util.Optional<Airplane> opt = airplaneRepo.findById(id);
        if (opt.isEmpty()) {
            throw new com.coforge.frs.exception.ResourceNotFoundException("Airplane not found");
        }
        return opt.get();
    }

    @Override
    public Airplane updateAirplane(int id, Airplane airplane) {
        Airplane existing = getAirplaneById(id);
        existing.setAirplaneName(airplane.getAirplaneName());
        existing.setModel(airplane.getModel());
        existing.setEconomySeats(airplane.getEconomySeats());
        existing.setBusinessSeats(airplane.getBusinessSeats());
        existing.setFirstClassSeats(airplane.getFirstClassSeats());
        return airplaneRepo.save(existing);
    }

    @Override
    public void deleteAirplane(int id) {
        Airplane airplane = getAirplaneById(id);
        airplaneRepo.delete(airplane);
    }
}
