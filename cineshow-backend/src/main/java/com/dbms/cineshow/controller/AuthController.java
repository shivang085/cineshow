package com.dbms.cineshow.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.dto.auth.AuthResponse;
import com.dbms.cineshow.dto.auth.CurrentUserResponse;
import com.dbms.cineshow.dto.auth.LoginRequest;
import com.dbms.cineshow.dto.auth.RegistrationResponse;
import com.dbms.cineshow.jpaModels.Admin;
import com.dbms.cineshow.jpaModels.Customer;
import com.dbms.cineshow.security.user.CustomUserDetails;
import com.dbms.cineshow.service.AuthService;

@RestController 
@RequestMapping ("/api/auth")
public class AuthController {
    
    @Autowired 
    private AuthService authService;

    @PostMapping ("/register")
    public ResponseEntity<RegistrationResponse> registerCustomer(@RequestBody Customer customer){
        
        RegistrationResponse response = authService.registerCustomer(customer);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping ("/login")
    public ResponseEntity<AuthResponse> loginCustomer(@RequestBody LoginRequest request){

        AuthResponse response = authService.loginCustomer(request);

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PostMapping ("/admin/register")
    public ResponseEntity<RegistrationResponse> registerAdmin(@RequestBody Admin admin){
        
        RegistrationResponse response = authService.registerAdmin(admin);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping ("/admin/login")
    public ResponseEntity<AuthResponse> loginAdmin(@RequestBody LoginRequest request){

        AuthResponse response = authService.loginAdmin(request);

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping ("/me")
    public ResponseEntity<CurrentUserResponse> getCurrentUser(
            @AuthenticationPrincipal CustomUserDetails user){
        
        CurrentUserResponse response = new CurrentUserResponse(
            user.getUserId(),
            user.getUsername(),
            user.getRole()
        );

        return new ResponseEntity<>(response, HttpStatus.OK);
    } 


}
