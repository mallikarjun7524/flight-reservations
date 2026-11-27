package com.coforge.frs.dto;

import java.time.LocalDateTime;

public class FlightRequest {
    private String flightNumber;
    private int sourceAirportId;
    private int destinationAirportId;
    private int airplaneId;
    private LocalDateTime departureTime;
    private LocalDateTime arrivalTime;
    private int economyFare;
    private int businessFare;
    private int firstClassFare;
    private String status;

    public FlightRequest() {
    }
    
    

    @Override
	public String toString() {
		return "FlightRequest [flightNumber=" + flightNumber + ", sourceAirportId=" + sourceAirportId
				+ ", destinationAirportId=" + destinationAirportId + ", airplaneId=" + airplaneId + ", departureTime="
				+ departureTime + ", arrivalTime=" + arrivalTime + ", economyFare=" + economyFare + ", businessFare="
				+ businessFare + ", firstClassFare=" + firstClassFare + ", status=" + status + "]";
	}



	public String getFlightNumber() { return flightNumber; }
    public void setFlightNumber(String flightNumber) { this.flightNumber = flightNumber; }

    public int getSourceAirportId() { return sourceAirportId; }
    public void setSourceAirportId(int sourceAirportId) { this.sourceAirportId = sourceAirportId; }

    public int getDestinationAirportId() { return destinationAirportId; }
    public void setDestinationAirportId(int destinationAirportId) { this.destinationAirportId = destinationAirportId; }

    public int getAirplaneId() { return airplaneId; }
    public void setAirplaneId(int airplaneId) { this.airplaneId = airplaneId; }

    public LocalDateTime getDepartureTime() { return departureTime; }
    public void setDepartureTime(LocalDateTime departureTime) { this.departureTime = departureTime; }

    public LocalDateTime getArrivalTime() { return arrivalTime; }
    public void setArrivalTime(LocalDateTime arrivalTime) { this.arrivalTime = arrivalTime; }

    public int getEconomyFare() { return economyFare; }
    public void setEconomyFare(int economyFare) { this.economyFare = economyFare; }

    public int getBusinessFare() { return businessFare; }
    public void setBusinessFare(int businessFare) { this.businessFare = businessFare; }

    public int getFirstClassFare() { return firstClassFare; }
    public void setFirstClassFare(int firstClassFare) { this.firstClassFare = firstClassFare; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
