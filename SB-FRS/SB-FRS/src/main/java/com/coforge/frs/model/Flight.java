package com.coforge.frs.model;

import java.time.LocalDateTime;
import java.util.Optional;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "tbl_flights")
public class Flight {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "flight_id")
    private int flightId;

    @NotBlank
    @Column(name = "flight_number", unique = true)
    private String flightNumber;

    @NotNull
    @ManyToOne
    @JoinColumn(name = "departure_airport_id")
    private Airport sourceAirport;

    @NotNull
    @ManyToOne
    @JoinColumn(name = "arrival_airport_id")
    private Airport destinationAirport;

    @NotNull
    @ManyToOne
    @JoinColumn(name = "airplane_id")
    private Airplane airplane;

    @NotNull
    @Column(name = "departure_time")
    private LocalDateTime departureTime;

    @NotNull
    @Column(name = "arrival_time")
    private LocalDateTime arrivalTime;

    @Min(0)
    @Column(name = "economy_fare")
    private int economyFare;

    @Min(0)
    @Column(name = "business_fare")
    private int businessFare;

    @Min(0)
    @Column(name = "first_class_fare")
    private int firstClassFare;

    @NotBlank
    @Column(name = "status")
    private String status;
    @Column(name = "remaining_economy_seats")
    private int remainingEconomySeats;
    @Column(name = "remaining_business_seats")
    private int remainingBusinessSeats;
    @Column(name = "remaining_first_class_seats")
    private int remainingFirstClassSeats;

    public Flight() {
    }

    public Flight(int flightId, @NotBlank String flightNumber, @NotNull Airport sourceAirport,
            @NotNull Airport destinationAirport, @NotNull Airplane airplane, @NotNull LocalDateTime departureTime,
            @NotNull LocalDateTime arrivalTime, @Min(0) int economyFare, @Min(0) int businessFare,
            @Min(0) int firstClassFare, @NotBlank String status, int remainingEconomySeats, int remainingBusinessSeats,
            int remainingFirstClassSeats) {
        this.flightId = flightId;
        this.flightNumber = flightNumber;
        this.sourceAirport = sourceAirport;
        this.destinationAirport = destinationAirport;
        this.airplane = airplane;
        this.departureTime = departureTime;
        this.arrivalTime = arrivalTime;
        this.economyFare = economyFare;
        this.businessFare = businessFare;
        this.firstClassFare = firstClassFare;
        this.status = status;
        this.remainingEconomySeats = remainingEconomySeats;
        this.remainingBusinessSeats = remainingBusinessSeats;
        this.remainingFirstClassSeats = remainingFirstClassSeats;
    }

    public int getFlightId() {
        return flightId;
    }

    public void setFlightId(int flightId) {
        this.flightId = flightId;
    }

    public String getFlightNumber() {
        return flightNumber;
    }

    public void setFlightNumber(String flightNumber) {
        this.flightNumber = flightNumber;
    }

    public Airport getSourceAirport() {
        return sourceAirport;
    }

    public void setSourceAirport(Airport source) {
        this.sourceAirport = source;
    }

    public Airport getDestinationAirport() {
        return destinationAirport;
    }

    public void setDestinationAirport(Airport dest) {
        this.destinationAirport = dest;
    }

    public Airplane getAirplane() {
        return airplane;
    }

    public void setAirplane(Airplane airplane2) {
        this.airplane = airplane2;
    }

    public LocalDateTime getDepartureTime() {
        return departureTime;
    }

    public void setDepartureTime(LocalDateTime departureTime) {
        this.departureTime = departureTime;
    }

    public LocalDateTime getArrivalTime() {
        return arrivalTime;
    }

    public void setArrivalTime(LocalDateTime arrivalTime) {
        this.arrivalTime = arrivalTime;
    }

    public int getEconomyFare() {
        return economyFare;
    }

    public void setEconomyFare(int economyFare) {
        this.economyFare = economyFare;
    }

    public int getBusinessFare() {
        return businessFare;
    }

    public void setBusinessFare(int businessFare) {
        this.businessFare = businessFare;
    }

    public int getFirstClassFare() {
        return firstClassFare;
    }

    public void setFirstClassFare(int firstClassFare) {
        this.firstClassFare = firstClassFare;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public int getRemainingEconomySeats() {
        return remainingEconomySeats;
    }

    public void setRemainingEconomySeats(int remainingEconomySeats) {
        this.remainingEconomySeats = remainingEconomySeats;
    }

    public int getRemainingBusinessSeats() {
        return remainingBusinessSeats;
    }

    public void setRemainingBusinessSeats(int remainingBusinessSeats) {
        this.remainingBusinessSeats = remainingBusinessSeats;
    }

    public int getRemainingFirstClassSeats() {
        return remainingFirstClassSeats;
    }

    public void setRemainingFirstClassSeats(int remainingFirstClassSeats) {
        this.remainingFirstClassSeats = remainingFirstClassSeats;
    }

    @Override
    public String toString() {
        return "Flight [flightId=" + flightId + ", flightNumber=" + flightNumber
                + ", sourceAirport=" + sourceAirport
                + ", destinationAirport=" + destinationAirport
                + ", airplane=" + airplane
                + ", departureTime=" + departureTime
                + ", arrivalTime=" + arrivalTime
                + ", economyFare=" + economyFare
                + ", businessFare=" + businessFare
                + ", firstClassFare=" + firstClassFare
                + ", status=" + status + "]";
    }
}