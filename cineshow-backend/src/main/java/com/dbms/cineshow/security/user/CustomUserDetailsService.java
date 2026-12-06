package com.dbms.cineshow.security.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.dbms.cineshow.jpaModels.Admin;
import com.dbms.cineshow.jpaModels.Customer;
import com.dbms.cineshow.repository.AdminRepository;
import com.dbms.cineshow.repository.CustomerRepository;

@Service 
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired 
    private CustomerRepository customerRepository;

    @Autowired 
    private AdminRepository adminRepository;


    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException{
        if(username.startsWith("CUSTOMER:")){
            String email = username.substring("CUSTOMER:".length());
            Customer customer = customerRepository.findCustomerByEmail(email);
            
            if(customer == null){
                throw new UsernameNotFoundException("Customer Not Found : " + email);
            }

            return CustomUserDetails.fromCustomer(customer);
        }
        
        if(username.startsWith("ADMIN:")){
            String email = username.substring("ADMIN:".length());
            Admin admin = adminRepository.findAdminByEmail(email);
            
            if(admin == null){
                throw new UsernameNotFoundException("Admin Not Found : " + email);
            }

            return CustomUserDetails.fromAdmin(admin);
        }

        throw new UsernameNotFoundException("Invalid authentication identifier.");
    }
}
