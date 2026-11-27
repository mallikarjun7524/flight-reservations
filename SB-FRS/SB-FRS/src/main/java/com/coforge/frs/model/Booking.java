package com.coforge.frs.model;

import java.time.LocalDateTime;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "tbl_bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "booking_id")
    private int bookingId;

    @NotNull
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @NotNull
    @ManyToOne
    @JoinColumn(name = "flight_id")
    private Flight flight;

    @NotNull
    @Column(name = "booking_date")
    private LocalDateTime bookingDate;

    @NotBlank
    @Column(name = "class_type")
    private String classType;

    @Min(1)
    @Column(name = "total_passengers")
    private int totalPassengers;

    @Min(1)
    @Column(name = "total_amount")
    private int totalAmount;

    @NotBlank
    @Column(name = "booking_status")
    private String bookingStatus;

    @OneToMany(mappedBy = "booking", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @com.fasterxml.jackson.annotation.JsonManagedReference
    private java.util.List<Passenger> passengers;

    public Booking() {
    }

    public Booking(int bookingId, User user, Flight flight,
                   LocalDateTime bookingDate, String classType,
                   int totalPassengers, int totalAmount,
                   String bookingStatus) {
        this.bookingId = bookingId;
        this.user = user;
        this.flight = flight;
        this.bookingDate = bookingDate;
        this.classType = classType;
        this.totalPassengers = totalPassengers;
        this.totalAmount = totalAmount;
        this.bookingStatus = bookingStatus;
    }

    public int getBookingId() {
        return bookingId;
    }

    public void setBookingId(int bookingId) {
        this.bookingId = bookingId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Flight getFlight() {
        return flight;
    }

    public void setFlight(Flight flight) {
        this.flight = flight;
    }

    public LocalDateTime getBookingDate() {
        return bookingDate;
    }

    public void setBookingDate(LocalDateTime bookingDate) {
        this.bookingDate = bookingDate;
    }

    public String getClassType() {
        return classType;
    }

    public void setClassType(String classType) {
        this.classType = classType;
    }

    public int getTotalPassengers() {
        return totalPassengers;
    }

    public void setTotalPassengers(int totalPassengers) {
        this.totalPassengers = totalPassengers;
    }

    public int getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(int totalAmount) {
        this.totalAmount = totalAmount;
    }

    public String getBookingStatus() {
        return bookingStatus;
    }

    public void setBookingStatus(String bookingStatus) {
        this.bookingStatus = bookingStatus;
    }

    public java.util.List<Passenger> getPassengers() {
        return passengers;
    }

    public void setPassengers(java.util.List<Passenger> passengers) {
        this.passengers = passengers;
    }

    @Override
    public String toString() {
        return "Booking [bookingId=" + bookingId + ", user=" + user
                + ", flight=" + flight + ", bookingDate=" + bookingDate
                + ", classType=" + classType
                + ", totalPassengers=" + totalPassengers
                + ", totalAmount=" + totalAmount
                + ", bookingStatus=" + bookingStatus + "]";
    }
}