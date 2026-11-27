package com.coforge.frs.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coforge.frs.model.Airport;

public interface AirportRepo extends JpaRepository<Airport, Integer> {

    Airport findByCity(String city);

}
