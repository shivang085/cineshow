package com.dbms.cineshow.jpaModels;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "Seat")
public class Seat {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    @Column (name = "SeatID")
    private Integer seatId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ScreenID", nullable = false)
    private Screen screen;

    @Column(name = "RowNo", nullable = false)
    private String rowNo;

    @Column(name = "SeatNo", nullable = false)
    private Integer seatNo;

    @OneToMany(mappedBy = "seat")
    private List<ShowSeatAllocation> allocations = new ArrayList<>();
}