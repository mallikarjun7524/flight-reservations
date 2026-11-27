package com.coforge.frs.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coforge.frs.model.Airplane;

public interface AirplaneRepo extends JpaRepository<Airplane, Integer> {

}
