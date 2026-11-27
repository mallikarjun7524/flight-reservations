package com.coforge.frs.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.coforge.frs.model.Booking;

public interface BookingRepo extends JpaRepository<Booking, Integer> {

    List<Booking> findByUser_UserId(int userId);

    @Query("""
    		SELECT b
    		FROM Booking b
    		WHERE b.flight.flightId = :flightId
    		  AND b.classType = :classType
    		  AND b.bookingStatus = :bookingStatus
    		ORDER BY b.bookingDate ASC
    		""")
    		Booking findFirstBooking(
    		        @Param("flightId") int flightId,
    		        @Param("classType") String classType,
    		        @Param("bookingStatus") String bookingStatus);

}
