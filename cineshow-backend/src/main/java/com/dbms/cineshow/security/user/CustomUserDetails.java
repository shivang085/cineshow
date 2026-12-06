package com.dbms.cineshow.security.user;

import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.dbms.cineshow.jpaModels.Admin;
import com.dbms.cineshow.jpaModels.Customer;

import lombok.AllArgsConstructor;
 
@AllArgsConstructor 
public class CustomUserDetails implements UserDetails {

    private final Integer userId;
    private final String email;
    private final String password;
    private final String role;

    public static CustomUserDetails fromCustomer(Customer customer){
        return new CustomUserDetails(
            customer.getUserId(),
            customer.getEmail(),
            customer.getPassword(),
            "CUSTOMER"
        );
    }

    public static CustomUserDetails fromAdmin(Admin admin){
        return new CustomUserDetails(
            admin.getAdminId(),
            admin.getEmail(),
            admin.getPassword(),
            "ADMIN"
        );
    }

    public Integer getUserId(){
        return userId;
    }

    @Override 
    public String getUsername(){
        return email;
    }

    @Override 
    public String getPassword(){
        return password;
    }

    public String getRole(){
        return role;
    }

    @Override 
    public Collection<? extends GrantedAuthority> getAuthorities(){
        return List.of( new SimpleGrantedAuthority("ROLE_" + role) );
    }
}
