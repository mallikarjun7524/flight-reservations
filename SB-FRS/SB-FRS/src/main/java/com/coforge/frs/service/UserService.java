package com.coforge.frs.service;

import com.coforge.frs.model.User;

import jakarta.validation.Valid;

public interface UserService {

    boolean registerUser(User user);
    User getUserByEmail(String email);
    java.util.List<User> getAllUsers();
    User getUserById(int id);
    User updateUser(int id, User user);
    void deleteUser(int id);

}
