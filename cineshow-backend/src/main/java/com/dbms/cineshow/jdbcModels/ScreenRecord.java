package com.dbms.cineshow.jdbcModels;

import lombok.With;

@With 
public record ScreenRecord(
    Integer screenId,
    String screenName,
    Integer seatingCapacity,
    Integer theatreId
) {}