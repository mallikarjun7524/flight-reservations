package com.coforge.frs.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.coforge.frs.dto.BookingRequest;
import com.coforge.frs.exception.InsufficientFundsException;
import com.coforge.frs.exception.ResourceNotFoundException;
import com.coforge.frs.model.Airplane;
import com.coforge.frs.model.Booking;
import com.coforge.frs.model.Flight;
import com.coforge.frs.model.Passenger;
import com.coforge.frs.model.Transaction;
import com.coforge.frs.model.User;
import com.coforge.frs.model.Wallet;
import com.coforge.frs.repo.BookingRepo;
import com.coforge.frs.repo.FlightRepo;
import com.coforge.frs.repo.PassengerRepo;
import com.coforge.frs.repo.TransactionRepo;
import com.coforge.frs.repo.UserRepo;
import com.coforge.frs.repo.WalletRepo;
import com.coforge.frs.repo.AirplaneRepo;

@Service
public class BookingServiceImpl implements BookingService {

    private BookingRepo bookingRepo;
    private FlightRepo flightRepo;
    private UserRepo userRepo;
    private PassengerRepo passengerRepo;
    private WalletRepo walletRepo;
    private TransactionRepo transactionRepo;
    private AirplaneRepo airplaneRepo;

    @Autowired
    public BookingServiceImpl(BookingRepo bookingRepo, FlightRepo flightRepo, UserRepo userRepo,
            PassengerRepo passengerRepo, WalletRepo walletRepo, TransactionRepo transactionRepo,
            AirplaneRepo airplaneRepo) {
        this.bookingRepo = bookingRepo;
        this.flightRepo = flightRepo;
        this.userRepo = userRepo;
        this.passengerRepo = passengerRepo;
        this.walletRepo = walletRepo;
        this.transactionRepo = transactionRepo;
        this.airplaneRepo = airplaneRepo;
    }

    @Override
    public Booking bookFlight(BookingRequest request) {
        Optional<User> userOpt = userRepo.findById(request.getUserId());
        if (userOpt.isEmpty()) {
            throw new ResourceNotFoundException("User not found");
        }
        User user = userOpt.get();

        Optional<Flight> flightOpt = flightRepo.findById(request.getFlightId());
        if (flightOpt.isEmpty()) {
            throw new ResourceNotFoundException("Flight not found");
        }
        Flight flight = flightOpt.get();

        int fare = 0;
        if (request.getClassType().equalsIgnoreCase("Economy")) {
            fare = flight.getEconomyFare();
        } else if (request.getClassType().equalsIgnoreCase("Business")) {
            fare = flight.getBusinessFare();
        } else if (request.getClassType().equalsIgnoreCase("First Class")) {
            fare = flight.getFirstClassFare();
        }

        int seatsRequested = request.getPassengers().size();
        int totalAmount = fare * seatsRequested;
      

        // Check seat availability
        boolean seatsAvailable = false;
        switch (request.getClassType().toLowerCase()) {
            case "economy":
                seatsAvailable = flight.getRemainingEconomySeats() >= seatsRequested;
                break;
            case "business":
                seatsAvailable = flight.getRemainingBusinessSeats() >= seatsRequested;
                break;
            case "first class":
                seatsAvailable = flight.getRemainingFirstClassSeats() >= seatsRequested;
                break;
        }

        String bookingStatus;

        if (seatsAvailable) {
            // Seats available - confirm immediately
            Wallet wallet = walletRepo.findByUser_UserId(user.getUserId());
            if (wallet == null || wallet.getBalance() < totalAmount) {
                throw new InsufficientFundsException("Insufficient funds in wallet");
            }

            // Deduct wallet
            wallet.setBalance(wallet.getBalance() - totalAmount);
            walletRepo.save(wallet);

            // Deduct seats
            switch (request.getClassType().toLowerCase()) {
                case "economy":
                    flight.setRemainingEconomySeats(flight.getRemainingEconomySeats() - seatsRequested);
                    break;
                case "business":
                    flight.setRemainingBusinessSeats(flight.getRemainingBusinessSeats() - seatsRequested);
                    break;
                case "first class":
                    flight.setRemainingFirstClassSeats(flight.getRemainingFirstClassSeats() - seatsRequested);
                    break;
            }
            flightRepo.save(flight);

            bookingStatus = "Confirmed";

            // Create booking
            Booking booking = new Booking();
            booking.setUser(user);
            booking.setFlight(flight);
            booking.setBookingDate(LocalDateTime.now());
            booking.setClassType(request.getClassType());
            booking.setTotalPassengers(seatsRequested);
            booking.setTotalAmount(totalAmount);
            booking.setBookingStatus(bookingStatus);
            Booking savedBooking = bookingRepo.save(booking);

            // Add passengers
            for (Passenger p : request.getPassengers()) {
                p.setBooking(savedBooking);
                passengerRepo.save(p);
            }

            // Add transaction
            Transaction transaction = new Transaction();
            transaction.setWallet(wallet);
            transaction.setBooking(savedBooking);
            transaction.setAmount(totalAmount);
            transaction.setTransactionType("Debit");
            transaction.setTransactionDate(LocalDateTime.now());
            transactionRepo.save(transaction);

            return savedBooking;
        } else {
            // No seats available - add to waiting queue (no wallet deduction)
            bookingStatus = "Waiting";

            Booking booking = new Booking();
            booking.setUser(user);
            booking.setFlight(flight);
            booking.setBookingDate(LocalDateTime.now());
            booking.setClassType(request.getClassType());
            booking.setTotalPassengers(seatsRequested);
            booking.setTotalAmount(totalAmount);
            booking.setBookingStatus(bookingStatus);
            Booking savedBooking = bookingRepo.save(booking);

            // Add passengers
            for (Passenger p : request.getPassengers()) {
                p.setBooking(savedBooking);
                passengerRepo.save(p);
            }

            return savedBooking;
        }
    }

    @Override
    public List<Booking> getUserBookings(int userId) {
        return bookingRepo.findByUser_UserId(userId);
    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepo.findAll();
    }

    @Override
    public Booking getBookingById(int id) {
        java.util.Optional<Booking> opt = bookingRepo.findById(id);
        if (opt.isEmpty()) {
            throw new com.coforge.frs.exception.ResourceNotFoundException("Booking not found");
        }
        return opt.get();
    }

    @Override
    public Booking updateBooking(int id, BookingRequest request) {
        Booking booking = getBookingById(id);
        booking.setClassType(request.getClassType());
        return bookingRepo.save(booking);
    }

    @Override
    public void deleteBooking(int id) {
        Booking booking = getBookingById(id);
        bookingRepo.delete(booking);
    }

    @Override
    public Booking cancelBooking(int bookingId) {
        Optional<Booking> bookingOpt = bookingRepo.findById(bookingId);
        if (bookingOpt.isEmpty()) {
            throw new ResourceNotFoundException("Booking not found");
        }
        Booking booking = bookingOpt.get();

        if (!booking.getBookingStatus().equalsIgnoreCase("Confirmed")) {
            throw new IllegalArgumentException("Booking is not confirmed");
        }

        booking.setBookingStatus("Cancelled");
        Booking savedBooking = bookingRepo.save(booking);

        // Restore seats on the flight
        Flight flight = booking.getFlight();
        int seatsToRestore = booking.getTotalPassengers();
        switch (booking.getClassType().toLowerCase()) {
            case "economy":
                flight.setRemainingEconomySeats(flight.getRemainingEconomySeats() + seatsToRestore);
                break;
            case "business":
                flight.setRemainingBusinessSeats(flight.getRemainingBusinessSeats() + seatsToRestore);
                break;
            case "first class":
                flight.setRemainingFirstClassSeats(flight.getRemainingFirstClassSeats() + seatsToRestore);
                break;
        }
        flightRepo.save(flight);

        // Refund logic
        Wallet wallet = walletRepo.findByUser_UserId(booking.getUser().getUserId());
        if (wallet != null) {
            wallet.setBalance(wallet.getBalance() + booking.getTotalAmount());
            walletRepo.save(wallet);

            Transaction transaction = new Transaction();
            transaction.setWallet(wallet);
            transaction.setBooking(savedBooking);
            transaction.setAmount(booking.getTotalAmount());
            transaction.setTransactionType("Credit (Refund)");
            transaction.setTransactionDate(LocalDateTime.now());
            transactionRepo.save(transaction);
        }

        // Auto-confirm waiting bookings
        boolean checkWaiting = true;
        while (checkWaiting) {
            Booking nextWaiting = bookingRepo.findFirstBooking(
                    flight.getFlightId(), booking.getClassType(), "Waiting");
            
            if (nextWaiting == null) {
                checkWaiting = false;
                break;
            }

            int waitingSeatsNeeded = nextWaiting.getTotalPassengers();
            boolean canConfirm = false;

            switch (nextWaiting.getClassType().toLowerCase()) {
                case "economy":
                    canConfirm = flight.getRemainingEconomySeats() >= waitingSeatsNeeded;
                    break;
                case "business":
                    canConfirm = flight.getRemainingBusinessSeats() >= waitingSeatsNeeded;
                    break;
                case "first class":
                    canConfirm = flight.getRemainingFirstClassSeats() >= waitingSeatsNeeded;
                    break;
            }

            if (canConfirm) {
                // Try to deduct wallet
                Wallet waitingWallet = walletRepo.findByUser_UserId(nextWaiting.getUser().getUserId());
                if (waitingWallet != null && waitingWallet.getBalance() >= nextWaiting.getTotalAmount()) {
                    // Deduct wallet
                    waitingWallet.setBalance(waitingWallet.getBalance() - nextWaiting.getTotalAmount());
                    walletRepo.save(waitingWallet);

                    // Deduct seats
                    switch (nextWaiting.getClassType().toLowerCase()) {
                        case "economy":
                            flight.setRemainingEconomySeats(flight.getRemainingEconomySeats() - waitingSeatsNeeded);
                            break;
                        case "business":
                            flight.setRemainingBusinessSeats(flight.getRemainingBusinessSeats() - waitingSeatsNeeded);
                            break;
                        case "first class":
                            flight.setRemainingFirstClassSeats(flight.getRemainingFirstClassSeats() - waitingSeatsNeeded);
                            break;
                    }
                    flightRepo.save(flight);

                    // Confirm booking
                    nextWaiting.setBookingStatus("Confirmed");
                    bookingRepo.save(nextWaiting);

                    // Record transaction
                    Transaction waitingTx = new Transaction();
                    waitingTx.setWallet(waitingWallet);
                    waitingTx.setBooking(nextWaiting);
                    waitingTx.setAmount(nextWaiting.getTotalAmount());
                    waitingTx.setTransactionType("Debit");
                    waitingTx.setTransactionDate(LocalDateTime.now());
                    transactionRepo.save(waitingTx);
                } else {
                    // Not enough money, maybe fail their booking or just break and wait for them to add money?
                    // To avoid infinite loop on this same booking, let's just break for now.
                    checkWaiting = false;
                }
            } else {
                // Not enough seats for the first waiting person
                checkWaiting = false;
            }
        }

        return savedBooking;
    }
}
