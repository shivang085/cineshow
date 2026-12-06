package com.dbms.cineshow.dto.auth;

public record RegistrationResponse (
    Integer userId,
    String email,
    String role
){}
