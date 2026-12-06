package com.dbms.cineshow.jdbcModels;

import lombok.With;

@With 
public record TheatreRecord(
    Integer theatreId,
    String name,
    String contactNo,
    String buildingName,
    String street,
    String area,
    String city,
    String state,
    String pinCode
) {}