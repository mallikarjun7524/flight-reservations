import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import styles from './Navbar.module.css';
import { Plane, LogOut, User } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <Plane className={styles.logoIcon} />
          <span>AeroFlight</span>
        </Link>
        
        <div className={styles.navLinks}>
          {user ? (
            <>
              {user.role === 'ADMIN' && (
                <Link to="/admin" className={styles.link}>Dashboard</Link>
              )}
              {user.role === 'CUSTOMER' && (
                <>
                  <Link to="/bookings" className={styles.link}>My Bookings</Link>
                  <Link to="/wallet" className={styles.link}>Wallet</Link>
                </>
              )}
              <div className={styles.userMenu}>
                <span className={styles.greeting}>Hi, {user.fullName || 'User'}</span>
                <button onClick={handleLogout} className={styles.logoutBtn}>
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.loginBtn}>Login</Link>
              <Link to="/register" className={styles.registerBtn}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
