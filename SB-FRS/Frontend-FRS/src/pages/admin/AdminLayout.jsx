import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Plane, MapPin, Calendar, Users, Briefcase } from 'lucide-react';
import { Airports } from './Airports';
import { Airplanes } from './Airplanes';
import { Flights } from './Flights';
import { Bookings } from './Bookings';
import { Dashboard } from './Dashboard';
import styles from './AdminLayout.module.css';

export const AdminLayout = () => {
  const location = useLocation();

  const navItems = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/airports', label: 'Airports', icon: MapPin },
    { path: '/admin/airplanes', label: 'Airplanes', icon: Plane },
    { path: '/admin/flights', label: 'Flights', icon: Calendar },
    { path: '/admin/bookings', label: 'Bookings', icon: Briefcase },
  ];

  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>Admin Panel</h2>
        </div>
        <nav className={styles.sidebarNav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`${styles.navItem} ${isActive ? styles.active : ''}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className={styles.mainContent}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/airports" element={<Airports />} />
          <Route path="/airplanes" element={<Airplanes />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/bookings" element={<Bookings />} />
        </Routes>
      </main>
    </div>
  );
};
