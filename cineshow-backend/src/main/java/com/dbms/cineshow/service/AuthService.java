package com.dbms.cineshow.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.dbms.cineshow.dto.auth.AuthResponse;
import com.dbms.cineshow.dto.auth.LoginRequest;
import com.dbms.cineshow.dto.auth.RegistrationResponse;
import com.dbms.cineshow.exception.DuplicateResourceException;
import com.dbms.cineshow.jpaModels.Admin;
import com.dbms.cineshow.jpaModels.Customer;
import com.dbms.cineshow.repository.AdminRepository;
import com.dbms.cineshow.repository.CustomerRepository;
import com.dbms.cineshow.security.user.CustomUserDetails;
import com.dbms.cineshow.security.util.JwtUtil;

@Service 
public class AuthService {
    
    @Autowired 
    private CustomerRepository customerRepository;
    @Autowired 
    private AdminRepository adminRepository;
    @Autowired 
    private PasswordEncoder passwordEncoder;
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired 
    private JwtUtil jwtUtil;

    public RegistrationResponse registerCustomer(Customer customer){
        String email = customer.getEmail().trim();

        if(customerRepository.findCustomerByEmail(email)!=null){
            throw new DuplicateResourceException("Customer email already registered.");
        }

        customer.setEmail(email);
        String password = customer.getPassword();
        customer.setPassword(passwordEncoder.encode(password));

        Customer saved = customerRepository.save(customer);

        return new RegistrationResponse(
            saved.getUserId(),
            saved.getEmail(),
            "CUSTOMER"
        );
    }

    public RegistrationResponse registerAdmin(Admin admin){
        String email = admin.getEmail().trim();

        if(adminRepository.findAdminByEmail(email)!=null){
            throw new DuplicateResourceException("Admin email already registered");
        }

        admin.setEmail(email);
        String password = admin.getPassword();
        admin.setPassword(passwordEncoder.encode(password));

        Admin saved = adminRepository.save(admin);

        return new RegistrationResponse(
            saved.getAdminId(),
            saved.getEmail(),
            "ADMIN"
        );
    }

    public AuthResponse loginCustomer(LoginRequest request){
        String email = request.email().trim();

        
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                "CUSTOMER:" + email,
                request.password()
        ));
    
        CustomUserDetails user = (CustomUserDetails) authentication.getPrincipal();

        String token = jwtUtil.generateToken(user);

        return new AuthResponse(
            token,
            user.getUserId(),
            user.getUsername(),
            user.getRole()
        );
           
    }

    public AuthResponse loginAdmin(LoginRequest request){
        String email = request.email().trim();

        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                "ADMIN:" + email,
                request.password()
            )
        );

        CustomUserDetails user = (CustomUserDetails) authentication.getPrincipal();

        String token = jwtUtil.generateToken(user);

        return new AuthResponse(
            token,
            user.getUserId(),
            user.getUsername(),
            user.getRole()
        );
    }
        
        

}
