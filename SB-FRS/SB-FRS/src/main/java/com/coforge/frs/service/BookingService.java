package com.coforge.frs.service;

import java.util.List;
import com.coforge.frs.dto.BookingRequest;
import com.coforge.frs.model.Booking;

public interface BookingService {
    Booking bookFlight(BookingRequest request);
    List<Booking> getUserBookings(int userId);
    List<Booking> getAllBookings();
    Booking getBookingById(int id);
    Booking updateBooking(int id, BookingRequest request);
    void deleteBooking(int id);
    Booking cancelBooking(int bookingId);
}
