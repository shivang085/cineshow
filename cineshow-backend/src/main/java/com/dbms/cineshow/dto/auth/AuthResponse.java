package com.dbms.cineshow.dto.auth;

public record AuthResponse (

    String token,
    Integer userId,
    String email,
    String role
){}
