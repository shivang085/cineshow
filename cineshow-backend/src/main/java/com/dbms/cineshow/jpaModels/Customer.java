package com.dbms.cineshow.jpaModels;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "Customer")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "UserId")
    private Integer userId ;

    @Column(name = "FirstName", nullable = false, length = 20)
    private String firstName;

    @Column(name = "MiddleName", length = 20)
    private String middleName;

    @Column(name = "LastName", length = 20)
    private String lastName;

    @Column(name = "DOB")
    private LocalDate dob;

    @Enumerated(EnumType.STRING)
    @Column(name = "Gender")
    private Gender gender;

    @Column(name = "PhoneNo", length = 10)
    private String phoneNo;

    @Column(name = "Password", length = 255)
    private String password;

    @Column(name = "Email", length = 100)
    private String email;

    @Column(name = "HouseNo", length = 10)
    private String houseNo;

    @Column(name = "Street", length = 50)
    private String street;

    @Column(name = "Area", length = 50)
    private String area;

    @Column(name = "City", length = 50)
    private String city;

    @Column(name = "State", length = 50)
    private String state;

    @Column(name = "PinCode", length = 10)
    private String pinCode;

    // @OneToMany(mappedBy = "customer")
    // private List<Booking> bookings = new ArrayList<>();
}
