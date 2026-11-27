package com.coforge.frs.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coforge.frs.model.Passenger;

public interface PassengerRepo extends JpaRepository<Passenger, Integer> {

}
