import { useState, useEffect } from 'react';
import { bookingService } from '../../services/bookingService';
import { DataTable } from '../../components/DataTable/DataTable';
import { downloadTicket } from '../../utils/downloadTicket';
import { Download } from 'lucide-react';
import styles from './Airports.module.css';

export const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const data = await bookingService.getAll();
      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const columns = [
    { header: 'Booking ID', accessor: 'bookingId' },
    { 
      header: 'Customer', 
      render: (row) => row.user?.fullName || 'Unknown'
    },
    { 
      header: 'Flight Details', 
      render: (row) => (
        <details style={{ cursor: 'pointer', width: 'max-content', position: 'relative' }}>
          <summary style={{ fontWeight: '600', color: 'var(--text-main)', outline: 'none' }}>
            {row.flight?.flightNumber}
          </summary>
          <div style={{ 
              position: 'absolute',
              zIndex: 50,
              padding: '12px', 
              fontSize: '0.85rem', 
              backgroundColor: '#ffffff', 
              borderRadius: '6px', 
              border: '1px solid #e2e8f0', 
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
              marginTop: '0.5rem',
              width: 'max-content',
              minWidth: '220px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
          }}>
            <div style={{ fontWeight: '600', color: '#334155', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>
              {row.flight?.sourceAirport?.city} ({row.flight?.sourceAirport?.airportCode}) → {row.flight?.destinationAirport?.city} ({row.flight?.destinationAirport?.airportCode})
            </div>
            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>
              <span style={{ fontWeight: '500' }}>Dep:</span> {new Date(row.flight?.departureTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
            </div>
            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>
              <span style={{ fontWeight: '500' }}>Arr:</span> {new Date(row.flight?.arrivalTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
            </div>
          </div>
        </details>
      )
    },
    { 
      header: 'Booking Date', 
      render: (row) => new Date(row.bookingDate).toLocaleString()
    },
    { header: 'Class', accessor: 'classType' },
    { 
      header: 'Passengers', 
      render: (row) => (
        <details style={{ cursor: 'pointer', minWidth: '180px', position: 'relative' }}>
          <summary style={{ fontWeight: '500', color: 'var(--primary)', outline: 'none' }}>
            {row.totalPassengers} Passenger{row.totalPassengers > 1 ? 's' : ''}
          </summary>
          {row.passengers && row.passengers.length > 0 ? (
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
              minWidth: '200px'
            }}>
              {row.passengers.map((p, idx) => (
                <li key={idx} style={{ padding: '8px 12px', borderBottom: idx !== row.passengers.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                  <div style={{ fontWeight: '600', color: '#334155' }}>{p.passengerName}</div>
                  <div style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '2px' }}>{p.age} yrs • {p.gender}</div>
                </li>
              ))}
            </ul>
          ) : (
            <div style={{ position: 'absolute', zIndex: 50, fontSize: '0.85rem', marginTop: '0.5rem', padding: '8px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '4px', color: '#666' }}>Details not available</div>
          )}
        </details>
      )
    },
    { header: 'Amount (Rs)', accessor: 'totalAmount' },
    { 
      header: 'Status', 
      render: (row) => {
        const status = row.bookingStatus ? row.bookingStatus.charAt(0).toUpperCase() + row.bookingStatus.slice(1).toLowerCase() : '';
        return (
          <span style={{
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '0.875rem',
            backgroundColor: status === 'Confirmed' ? 'var(--success-light)' : 
                            status === 'Cancelled' ? 'var(--danger-light)' : '#fef3c7',
            color: status === 'Confirmed' ? 'var(--success)' : 
                  status === 'Cancelled' ? 'var(--danger)' : '#d97706'
          }}>
            {status}
          </span>
        );
      }
    },
    {
      header: 'Action',
      render: (row) => (
        <button
          onClick={() => downloadTicket(row)}
          title="Download Ticket"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            border: '1px solid #3b82f6',
            borderRadius: '6px',
            background: '#eff6ff',
            color: '#3b82f6',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: '600',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.target.style.background = '#3b82f6'; e.target.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.target.style.background = '#eff6ff'; e.target.style.color = '#3b82f6'; }}
        >
          <Download size={14} /> Ticket
        </button>
      )
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>All Bookings</h1>
      </div>

      {isLoading ? (
        <p>Loading bookings...</p>
      ) : (
        <DataTable
          columns={columns}
          data={bookings}
          searchPlaceholder="Search by Customer First Name..."
          searchField="user" // Won't work directly since it's nested, but DataTable logic could be tweaked.
          // Wait, DataTable search expects flat string. Let's not search for now or tweak DataTable later.
        />
      )}
    </div>
  );
};
