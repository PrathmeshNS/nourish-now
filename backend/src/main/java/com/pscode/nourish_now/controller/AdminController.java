package com.pscode.nourish_now.controller;


import com.pscode.nourish_now.entity.Users;
import com.pscode.nourish_now.enums.UserRole;
import com.pscode.nourish_now.exception.custome.UserAlreadyExistException;
import com.pscode.nourish_now.service.AdminService;
import com.pscode.nourish_now.service.UserService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("admin")
public class AdminController {

    private final PasswordEncoder encoder;

    @Autowired
    private AdminService adminService;

    @Autowired
    private UserService service;


    AdminController(PasswordEncoder encoder) {
        this.encoder = encoder;
    }


@PostMapping("register")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
	public ResponseEntity<?> register(@RequestBody Users user) {
		user.setRole(UserRole.ADMIN);
		user.setPassword(encoder.encode(user.getPassword()));
		try {
			return new ResponseEntity<>(service.saveUser(user), HttpStatus.CREATED);
		} catch (UserAlreadyExistException e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
		}
	}

    @GetMapping("/")
    public String ky() {
        return "Hello, There \n There is Admin naaaa...... \n I know You are Admin..... \n I will Detect you!!!";
    }

    @GetMapping("approve-user/{id}")
    public ResponseEntity<String> approveUser(@PathVariable("id") Long id) {
        return adminService.approveUser(id);
    }

    @GetMapping("reject-user/{id}")
    public ResponseEntity<String> rejectUser(@PathVariable("id") Long id) {
        return adminService.rejectUser(id);
    }

    @GetMapping("logout")
    public void logoutAdmin() {
        return;
    }

}
