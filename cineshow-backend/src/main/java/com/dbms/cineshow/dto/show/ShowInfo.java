package com.dbms.cineshow.dto.show;

import java.time.LocalDate;
import java.time.LocalTime;

// import lombok.AllArgsConstructor;
// import lombok.Getter;
// import lombok.Setter;

public record ShowInfo (
    Integer showId,
    LocalDate showDate,
    LocalTime showTime,
    Long ticketPrice,
    Integer availableSeats,
    String showLanguage,
    String showFormat
){}


// @AllArgsConstructor 
// @Getter 
// @Setter 
// public class ShowInfo {
//     private Integer showId;
//     private LocalDate showDate;
//     private LocalTime showTime;
//     private String showLanguage;
//     private String showFormat;

// }
