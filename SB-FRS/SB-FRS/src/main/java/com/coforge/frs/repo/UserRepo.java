package com.coforge.frs.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.coforge.frs.model.User;

public interface UserRepo extends JpaRepository<User, Integer> {

    boolean existsByEmail(String email);
    
    User getUserByEmail(String email);

}
