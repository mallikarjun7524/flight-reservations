package com.coforge.frs.dto;

import java.util.List;
import com.coforge.frs.model.Passenger;

public class BookingRequest {
	private int userId;
	private int flightId;
	private String classType;
	private List<Passenger> passengers;

	public BookingRequest() {
	}

	public int getUserId() {
		return userId;
	}

	public void setUserId(int userId) {
		this.userId = userId;
	}

	public int getFlightId() {
		return flightId;
	}

	public void setFlightId(int flightId) {
		this.flightId = flightId;
	}

	public String getClassType() {
		return classType;
	}

	public void setClassType(String classType) {
		this.classType = classType;
	}

	public List<Passenger> getPassengers() {
		return passengers;
	}

	public void setPassengers(List<Passenger> passengers) {
		this.passengers = passengers;
	}
}
