package com.coforge.frs.model;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "tbl_airports")
public class Airport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "airport_id")
    private int airportId;

    @NotBlank
    @Column(name = "airport_name")
    private String airportName;

    @NotBlank
    @Column(name = "city")
    private String city;

    @NotBlank
    @Column(name = "airport_code", unique = true)
    private String airportCode;

    public Airport() {
    }

    public Airport(int airportId, String airportName, String city,
            String airportCode){
        this.airportId = airportId;
        this.airportName = airportName;
        this.city = city;
        this.airportCode = airportCode;
    }

    public int getAirportId() {
        return airportId;
    }

    public void setAirportId(int airportId) {
        this.airportId = airportId;
    }

    public String getAirportName() {
        return airportName;
    }

    public void setAirportName(String airportName) {
        this.airportName = airportName;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getAirportCode() {
        return airportCode;
    }

    public void setAirportCode(String airportCode) {
        this.airportCode = airportCode;
    }

	@Override
	public String toString() {
		return "Airport [airportId=" + airportId + ", airportName=" + airportName + ", city=" + city + ", airportCode="
				+ airportCode + "]";
	}
  
}
