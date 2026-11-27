package com.coforge.frs.repo;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import com.coforge.frs.model.Flight;

public interface FlightRepo extends JpaRepository<Flight, Integer> {

    @Query("SELECT f FROM Flight f WHERE f.sourceAirport.airportId = :sourceId AND f.destinationAirport.airportId = :destId AND f.status != 'Completed' AND f.status != 'Cancelled'")
    List<Flight> searchFlights(@Param("sourceId") int sourceId, @Param("destId") int destId);

}
