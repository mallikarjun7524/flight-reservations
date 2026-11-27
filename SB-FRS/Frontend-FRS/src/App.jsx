import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AdminLayout } from './pages/admin/AdminLayout';
import { Home } from './pages/customer/Home';
import { FlightResults } from './pages/customer/FlightResults';
import { BookingDetails } from './pages/customer/BookingDetails';
import { Wallet } from './pages/customer/Wallet';
import { MyBookings } from './pages/customer/MyBookings';
import './App.css';

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="app-wrapper">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<FlightResults />} />
        <Route path="/book/:id" element={<BookingDetails />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/*" element={<AdminLayout />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default App;
