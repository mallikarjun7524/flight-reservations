# AeroFlight - Flight Reservation System

## Overview

AeroFlight is a full-stack Flight Reservation System that provides an online platform for searching flights and managing flight bookings.

The application has two main roles: Customer and Admin.

Customers can search for available flights, view flight details, book tickets, manage their reservations, cancel eligible bookings, download tickets and manage their wallet balance.

Administrators can manage airports, airplanes and flights, monitor booking information and access the admin dashboard.

The application uses React.js for the frontend, Java Spring Boot for the backend and MySQL for database management.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Axios
- Vite
- Lucide React

### Backend
- Java 17
- Spring Boot 3.5.5
- Spring Web
- Spring Data JPA
- Hibernate ORM
- Spring Validation
- Maven

### Database
- MySQL

### Tools
- IntelliJ IDEA
- Visual Studio Code
- Postman
- Git
- GitHub

## Features

### Customer Module

- User registration and login
- Search flights based on source, destination and travel date
- View flight details, fares and seat availability
- Select travel classes such as Economy, Business and First Class
- Book flights by entering passenger details
- View booking history
- Cancel eligible confirmed bookings
- Download flight tickets
- Add money to the wallet
- View wallet balance
- View wallet transactions

### Admin Module

- Admin dashboard displaying application statistics
- Add, view, update and delete airports
- Add, view, update and delete airplanes
- Add, view, update and delete flights
- Manage flight schedules and ticket fares
- Manage seat availability
- Update flight status
- View all customer bookings
- View booking and passenger details
- Download booking tickets

## Application Architecture

The application follows a layered architecture.

```text
             React.js Frontend
                     |
                     |
              Axios REST APIs
                     |
                     |
             Spring Boot Backend
                     |
              Controller Layer
                     |
                Service Layer
                     |
              Repository Layer
                     |
             Spring Data JPA
                     |
                Hibernate
                     |
                     |
               MySQL Database
```

The frontend communicates with the backend through REST APIs using Axios.

The backend receives requests through controllers, processes business logic in the service layer and interacts with the database through repositories using Spring Data JPA and Hibernate.

## Project Structure

```text
Flight-Reservation-System/
|
|-- Frontend-FRS/
|   |
|   |-- public/
|   |-- src/
|   |   |
|   |   |-- assets/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |   |-- admin/
|   |   |   |-- customer/
|   |   |
|   |   |-- services/
|   |   |-- utils/
|   |   |
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- main.jsx
|   |
|   |-- package.json
|   |-- vite.config.js
|
|-- SB-FRS/
|   |
|   |-- src/main/java/com/coforge/frs/
|   |   |
|   |   |-- controller/
|   |   |-- service/
|   |   |-- repo/
|   |   |-- model/
|   |   |-- dto/
|   |   |   |-- exception/
|   |   |
|   |-- src/main/resources/
|   |   |-- application.properties
|   |
|   |-- pom.xml
|
|-- README.md
```

## Backend Architecture

The backend is organized into different layers.

| Layer | Responsibility |
|---|---|
| Controller | Handles incoming HTTP requests and returns responses |
| Service | Contains application business logic |
| Repository | Performs database operations |
| Model | Represents database entities |
| DTO | Transfers data between frontend and backend |
| Exception | Handles application errors and exceptions |

### Main Controllers

- UserController
- FlightController
- BookingController
- WalletController
- AirplaneController
- AirportController

## Database Entities

The application contains the following main entities:

| Entity | Description |
|---|---|
| User | Stores customer and administrator details |
| Airplane | Stores aircraft information |
| Airport | Stores airport information |
| Flight | Stores flight schedules, fares and seat availability |
| Booking | Stores reservation details |
| Passenger | Stores passenger information |
| Wallet | Maintains user wallet balances |
| Transaction | Records wallet credit and debit transactions |

### Entity Relationships

- One user can have multiple bookings.
- One flight can have multiple bookings.
- One airplane can be assigned to multiple flights at different times.
- One booking can contain multiple passengers.
- One user has a wallet.
- One wallet can have multiple transactions.
- A flight references its source and destination airports.

## Security Concepts and Learning

As part of learning full-stack application development, I am also studying authentication and authorization concepts using my existing knowledge of JWT and Spring Security from the Food Delivery Management System.

The security concepts include:

- User authentication using email and password
- Password encryption using BCrypt
- JWT token generation and validation
- Token-based authentication for subsequent API requests
- JWT authentication filters
- Role-based authorization for Admin and Customer
- Securing REST API endpoints
- Managing authenticated users using Spring Security's SecurityContext

**Note:** These security concepts are being studied alongside this project. JWT authentication and Spring Security are not currently implemented in the uploaded Flight Reservation System source code.

## Application Workflow

1. A customer registers or logs into the application.
2. The customer searches for available flights.
3. The customer selects a flight and travel class.
4. Passenger details are submitted.
5. The backend checks seat availability and wallet balance.
6. The booking is confirmed or placed in waiting status, depending on seat availability.
7. The customer can view booking details, cancel eligible bookings and download tickets.
8. Administrators manage airports, airplanes, flights and booking information.

## Getting Started

### Prerequisites

Make sure the following software is installed:

- Java 17
- Node.js and npm
- MySQL Server
- Maven

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Flight-Reservation-System.git

cd Flight-Reservation-System
```

### 2. Database Configuration

Create the MySQL database:

```sql
CREATE DATABASE air_line_reservation_system;
```

Configure the database connection in the backend `application.properties` file.

Example configuration:

```properties
spring.application.name=SB-FRS

server.port=1234

spring.datasource.url=jdbc:mysql://localhost:3306/air_line_reservation_system
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Set your MySQL username and password as environment variables before starting the backend.

Do not upload database passwords or other sensitive credentials to GitHub.

### 3. Run the Backend

Navigate to the backend directory:

```bash
cd SB-FRS
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:1234
```

### 4. Run the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd Frontend-FRS
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

The Vite configuration proxies API requests to the Spring Boot backend running on port 1234.

## Project Objective

The main objective of AeroFlight is to provide a convenient flight reservation platform that simplifies flight searching, ticket booking, passenger management and reservation administration.

This project provides practical exposure to full-stack web application development, REST API integration, layered backend architecture, database relationships and business logic implementation using React.js and Spring Boot.

## Project Information

**Project Name:** AeroFlight - Flight Reservation System

**Application Type:** Full-Stack Web Application

**Frontend:** React.js

**Backend:** Java Spring Boot

**Database:** MySQL

**Build Tool:** Maven
