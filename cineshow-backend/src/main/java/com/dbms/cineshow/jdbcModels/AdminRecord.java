package com.dbms.cineshow.jdbcModels;

public record AdminRecord(
    Integer adminId,
    String firstName,
    String middleName,
    String lastName,
    String role,
    String password,
    String email
) {}