package com.coforge.frs.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.coforge.frs.exception.ResourceAlreadyExistsException;
import com.coforge.frs.exception.ResourceNotFoundException;
import com.coforge.frs.model.User;
import com.coforge.frs.repo.UserRepo;

@Service
public class UserServiceImpl implements UserService{

    private UserRepo userRepository;
    
    @Autowired
    public UserServiceImpl(UserRepo userRepository) {
    	this.userRepository = userRepository;
    }

    @Override
    public boolean registerUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new ResourceAlreadyExistsException("User already exists, Please login.");
        }
        userRepository.save(user);
        return true;
    }

    @Override
    public User getUserByEmail(String email) {
        return userRepository.getUserByEmail(email);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(int id) {
        Optional<User> opt = userRepository.findById(id);
        if (opt.isEmpty()) {
            throw new ResourceNotFoundException("User not found");
        }
        return opt.get();
    }

    @Override
    public User updateUser(int id, User user) {
        User existing = getUserById(id);
        existing.setFullName(user.getFullName());
        existing.setEmail(user.getEmail());
        existing.setPassword(user.getPassword());
        existing.setRole(user.getRole());
        return userRepository.save(existing);
    }

    @Override
    public void deleteUser(int id) {
        User user = getUserById(id);
        userRepository.delete(user);
    }
}
