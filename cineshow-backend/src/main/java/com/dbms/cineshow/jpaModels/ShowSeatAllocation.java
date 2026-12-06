package com.dbms.cineshow.jpaModels;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "ShowSeatAllocation")
public class ShowSeatAllocation {

    @EmbeddedId
    private ShowSeatAllocationId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("showId")
    @JoinColumn(name = "ShowID", nullable = false)
    private Show show;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("seatId")
    @JoinColumn(name = "SeatID", nullable = false)
    private Seat seat;

    @Enumerated(EnumType.STRING)
    @Column(name = "Status", nullable = false)
    private SeatAllocationStatus status = SeatAllocationStatus.AVAILABLE;

    @OneToMany(mappedBy = "seatAllocation")
    private List<BookedSeats> bookedSeats = new ArrayList<>();
}