package com.dbms.cineshow.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dbms.cineshow.dto.booking.BookingListItem;
import com.dbms.cineshow.jdbcModels.CustomerRecord;
import com.dbms.cineshow.repository.CustomerRepository;


@Service 
public class CustomerService {
    
    @Autowired 
    private CustomerRepository customerRepository;

    public CustomerRecord getProfileDetails(Integer customerId){
        return customerRepository.getProfileDetails(customerId);
    }

    public List<BookingListItem> getMyBookings(Integer customerId){
        return customerRepository.getMyBookings(customerId);
    }
}
