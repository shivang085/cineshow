package com.dbms.cineshow.dto.auth;

public record CurrentUserResponse (
    Integer userId,
    String email,
    String role
){}
