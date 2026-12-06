package com.dbms.cineshow.jdbcModels;

import java.time.LocalDate;

import com.dbms.cineshow.jdbcModels.enums.Gender;

import lombok.With;

@With 
public record CustomerRecord(
    Integer userId,
    String firstName,
    String middleName,
    String lastName,
    LocalDate dob,
    Gender gender,
    String phoneNo,
    String password,
    String email,
    String houseNo,
    String street,
    String area,
    String city,
    String state,
    String pinCode
) {}