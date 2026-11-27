package com.coforge.frs.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "tbl_passengers")
public class Passenger {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "passenger_id")
    private int passengerId;

    @ManyToOne
    @JoinColumn(name = "booking_id")
    @com.fasterxml.jackson.annotation.JsonBackReference
    private Booking booking;

    @NotBlank
    @Column(name = "passenger_name")
    private String passengerName;

    @Min(1)
    @Column(name = "age")
    private int age;

    @NotBlank
    @Column(name = "gender")
    private String gender;

    @Column(name = "seat_number")
    private String seatNumber;

    public Passenger() {
    }

    public Passenger(int passengerId, Booking booking, String passengerName, int age, String gender,
            String seatNumber) {
        this.passengerId = passengerId;
        this.booking = booking;
        this.passengerName = passengerName;
        this.age = age;
        this.gender = gender;
        this.seatNumber = seatNumber;
    }

    public int getPassengerId() {
        return passengerId;
    }

    public void setPassengerId(int passengerId) {
        this.passengerId = passengerId;
    }

    public Booking getBooking() {
        return booking;
    }

    public void setBooking(Booking booking) {
        this.booking = booking;
    }

    public String getPassengerName() {
        return passengerName;
    }

    public void setPassengerName(String passengerName) {
        this.passengerName = passengerName;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getSeatNumber() {
        return seatNumber;
    }

    public void setSeatNumber(String seatNumber) {
        this.seatNumber = seatNumber;
    }

    @Override
    public String toString() {
        return "Passenger [passengerId=" + passengerId + ", booking=" + booking + ", passengerName="
                + passengerName + ", age=" + age + ", gender=" + gender + ", seatNumber=" + seatNumber + "]";
    }
}