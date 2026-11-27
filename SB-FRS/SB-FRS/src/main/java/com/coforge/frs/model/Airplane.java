package com.coforge.frs.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "tbl_airplanes")
public class Airplane {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "airplane_id")
    private int airplaneId;

    @NotBlank(message = "Airplane name is required")
    @Column(name = "airplane_name")
    private String airplaneName;

    @NotBlank(message = "Model is required")
    @Column(name = "model")
    private String model;

    @Min(value = 0, message = "Economy seats cannot be negative")
    @Column(name = "economy_seats")
    private int economySeats;

    @Min(value = 0, message = "Business seats cannot be negative")
    @Column(name = "business_seats")
    private int businessSeats;

    @Min(value = 0, message = "First class seats cannot be negative")
    @Column(name = "first_class_seats")
    private int firstClassSeats;

    public Airplane() {
    }

    public Airplane(int airplaneId, String airplaneName, String model,
                    int economySeats, int businessSeats, int firstClassSeats) {
        this.airplaneId = airplaneId;
        this.airplaneName = airplaneName;
        this.model = model;
        this.economySeats = economySeats;
        this.businessSeats = businessSeats;
        this.firstClassSeats = firstClassSeats;
    }

    public int getAirplaneId() {
        return airplaneId;
    }

    public void setAirplaneId(int airplaneId) {
        this.airplaneId = airplaneId;
    }

    public String getAirplaneName() {
        return airplaneName;
    }

    public void setAirplaneName(String airplaneName) {
        this.airplaneName = airplaneName;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public int getEconomySeats() {
        return economySeats;
    }

    public void setEconomySeats(int economySeats) {
        this.economySeats = economySeats;
    }

    public int getBusinessSeats() {
        return businessSeats;
    }

    public void setBusinessSeats(int businessSeats) {
        this.businessSeats = businessSeats;
    }

    public int getFirstClassSeats() {
        return firstClassSeats;
    }

    public void setFirstClassSeats(int firstClassSeats) {
        this.firstClassSeats = firstClassSeats;
    }
}