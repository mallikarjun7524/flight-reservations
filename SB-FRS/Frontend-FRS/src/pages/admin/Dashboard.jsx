import { useState, useEffect } from 'react';
import { airportService } from '../../services/airportService';
import { airplaneService } from '../../services/airplaneService';
import { flightService } from '../../services/flightService';
import { bookingService } from '../../services/bookingService';
import styles from './Dashboard.module.css';
import { Users, Plane, MapPin, Calendar, Briefcase } from 'lucide-react';
import { Card } from '../../components/Card';

export const Dashboard = () => {
  const [stats, setStats] = useState({
    airports: 0,
    airplanes: 0,
    flights: 0,
    bookings: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [airports, airplanes, flights, bookings] = await Promise.all([
          airportService.getAll(),
          airplaneService.getAll(),
          flightService.getAll(),
          bookingService.getAll()
        ]);
        setStats({
          airports: airports.length,
          airplanes: airplanes.length,
          flights: flights.length,
          bookings: bookings.length
        });
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { title: 'Total Airports', value: stats.airports, icon: MapPin, color: '#4f46e5', hoverGradient: 'linear-gradient(135deg, #6366f1, #4f46e5)' },
    { title: 'Total Airplanes', value: stats.airplanes, icon: Plane, color: '#0ea5e9', hoverGradient: 'linear-gradient(135deg, #38bdf8, #0ea5e9)' },
    { title: 'Total Flights', value: stats.flights, icon: Calendar, color: '#f59e0b', hoverGradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)' },
    { title: 'Total Bookings', value: stats.bookings, icon: Briefcase, color: '#10b981', hoverGradient: 'linear-gradient(135deg, #34d399, #10b981)' }
  ];

  if (isLoading) return <p>Loading dashboard...</p>;

  return (
    <div className={styles.dashboard}>
      <h1>Dashboard Overview</h1>
      
      <div className={styles.statsGrid}>
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={idx} 
              className={styles.statCard}
              style={{
                '--card-color': stat.color,
                '--card-color-light': `${stat.color}33`,
                '--hover-gradient': stat.hoverGradient
              }}
            >
              <div className={styles.iconWrapper} style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                <Icon size={28} />
              </div>
              <div className={styles.statInfo}>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
