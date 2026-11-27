import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { bookingService } from '../../services/bookingService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Plane, Calendar, Users, Briefcase, Download } from 'lucide-react';
import { toast } from 'sonner';
import { downloadTicket } from '../../utils/downloadTicket';
import styles from './MyBookings.module.css';

export const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchBookings = async () => {
    if (!user?.userId) return;
    setIsLoading(true);
    try {
      const data = await bookingService.getByUser(user.userId);
      // Sort bookings by date descending
      data.sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate));
      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingService.cancel(bookingId);
        toast.success('Booking cancelled successfully');
        fetchBookings(); // Refresh list
      } catch (error) {
        console.error(error);
        toast.error('Failed to cancel booking! Try again later.');
      }
    }
  };

  if (isLoading) return <div className={styles.loader}>Loading your bookings...</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>My Bookings</h1>

      {bookings.length === 0 ? (
        <Card className={styles.emptyState}>
          <Briefcase size={48} className={styles.emptyIcon} />
          <h3>No bookings found</h3>
          <p>You haven't made any flight bookings yet.</p>
        </Card>
      ) : (
        <div className={styles.bookingsList}>
          {bookings.map(booking => (
            <Card key={booking.bookingId} className={styles.bookingCard}>
              <div className={styles.header}>
                <div className={styles.flightInfo}>
                  <div className={styles.airlineLogo}><Plane size={24} /></div>
                  <div>
                    <h4>{booking.flight?.airplane?.airplaneName}</h4>
                    <span className={styles.flightNum}>{booking.flight?.flightNumber}</span>
                  </div>
                </div>

                <div className={styles.statusBadge} data-status={
                  booking.bookingStatus ? booking.bookingStatus.charAt(0).toUpperCase() + booking.bookingStatus.slice(1).toLowerCase() : ''
                }>
                  {booking.bookingStatus ? booking.bookingStatus.charAt(0).toUpperCase() + booking.bookingStatus.slice(1).toLowerCase() : ''}
                </div>
              </div>

              <div className={styles.routeInfo}>
                <div className={styles.routeItem}>
                  <span className={styles.time}>{new Date(booking.flight?.departureTime).toLocaleString()}</span>
                  <span className={styles.city}>{booking.flight?.sourceAirport?.city}</span>
                </div>
                <div className={styles.divider}></div>
                <div className={styles.routeItem}>
                  <span className={styles.time}>{new Date(booking.flight?.arrivalTime).toLocaleString()}</span>
                  <span className={styles.city}>{booking.flight?.destinationAirport?.city}</span>
                </div>
              </div>

              <div className={styles.footer}>
                <div className={styles.metaData}>
                  <div className={styles.metaItem}>
                    <Calendar size={16} />
                    <span>Booked on {new Date(booking.bookingDate).toLocaleDateString()}</span>
                  </div>
                  <div className={styles.metaItem} style={{ alignItems: 'flex-start' }}>
                    <Users size={16} style={{ marginTop: '2px' }} />
                    <div style={{ width: '100%' }}>
                      <span style={{ display: 'block', marginBottom: '4px' }}>Class: {booking.classType}</span>
                      <details style={{ cursor: 'pointer', position: 'relative' }}>
                        <summary style={{ fontWeight: '500', color: 'var(--primary)', outline: 'none', userSelect: 'none' }}>
                          View Passengers ({booking.totalPassengers})
                        </summary>
                        {booking.passengers && booking.passengers.length > 0 && (
                          <ul style={{
                            position: 'absolute',
                            zIndex: 50,
                            listStyleType: 'none',
                            padding: '0.5rem 0 0 0',
                            margin: 0,
                            fontSize: '0.85rem',
                            backgroundColor: '#ffffff',
                            borderRadius: '6px',
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
                            marginTop: '0.5rem',
                            width: 'max-content',
                            minWidth: '220px'
                          }}>
                            {booking.passengers.map((p, idx) => (
                              <li key={idx} style={{ padding: '8px 12px', borderBottom: idx !== booking.passengers.length - 1 ? '1px solid #e2e8f0' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: '600', color: '#334155' }}>{p.passengerName}</span>
                                <span style={{ color: '#64748b', fontSize: '0.75rem' }}>{p.age} yrs • {p.gender}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </details>
                    </div>
                  </div>
                </div>

                <div className={styles.actions}>
                  <span className={styles.price}>Rs. {booking.totalAmount}</span>
                  <Button variant="secondary" size="sm" onClick={() => downloadTicket(booking)}>
                    <Download size={14} /> Download
                  </Button>
                  {booking.bookingStatus === 'Confirmed' && (
                    <Button variant="danger" size="sm" onClick={() => handleCancel(booking.bookingId)}>
                      Cancel Ticket
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
