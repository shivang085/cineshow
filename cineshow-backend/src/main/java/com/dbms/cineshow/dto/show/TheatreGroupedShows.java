package com.dbms.cineshow.dto.show;

import java.util.List;

// import lombok.AllArgsConstructor;
// import lombok.Getter;
// import lombok.Setter;

public record TheatreGroupedShows (
    Integer theatreId,
    String theatreName,
    List<ShowInfo> shows
){}

// @AllArgsConstructor 
// @Getter 
// @Setter 
// public class TheatreGroupedShows {
//     private Integer theatreId;
//     private String theatreName;
//     private List<ShowInfo> shows;
// }
