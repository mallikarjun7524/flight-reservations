package com.coforge.frs.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.coforge.frs.dto.LoginInfo;
import com.coforge.frs.exception.InvalidCredentialsException;
import com.coforge.frs.exception.ResourceNotFoundException;
import com.coforge.frs.model.User;
import com.coforge.frs.service.UserService;

import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/frs/users")
public class UserController {
    
    UserService userService = null;

	@Autowired
	public UserController( UserService userService) {
		this.userService = userService;
	}
	
	@PostMapping("/register")
	public ResponseEntity<?> registerUser(@Valid @RequestBody User user) {
	    userService.registerUser(user);
	    return new ResponseEntity<>("SUCCESS : User created successfully.", HttpStatus.CREATED);
	}
	
	@PostMapping("/login")
	public ResponseEntity<?> getUserByEmail(@RequestBody LoginInfo info) {
	    User user = userService.getUserByEmail(info.getEmail());
	  
	    if(user == null) {
	        throw new ResourceNotFoundException("User does not exist, please register!");
	    }
	 
        if(!user.getPassword().equals(info.getPassword())) {
            throw new InvalidCredentialsException("Invalid Credentials!");
        }
        
        return new ResponseEntity<>(user, HttpStatus.OK);
	}
    
    @GetMapping
    public ResponseEntity<?> getAllUsers() {
        return new ResponseEntity<>(userService.getAllUsers(), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable int id) {
        return new ResponseEntity<>(userService.getUserById(id), HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable int id, @RequestBody User user) {
        userService.updateUser(id, user);
        return new ResponseEntity<>("SUCCESS : User updated successfully.", HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable int id) {
        userService.deleteUser(id);
        return new ResponseEntity<>("SUCCESS : User deleted successfully.", HttpStatus.OK);
    }
}
