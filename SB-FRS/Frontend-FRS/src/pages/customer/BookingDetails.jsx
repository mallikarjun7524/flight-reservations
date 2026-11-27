import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { flightService } from '../../services/flightService';
import { bookingService } from '../../services/bookingService';
import { AuthContext } from '../../context/AuthContext';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { Card } from '../../components/Card';
import { toast } from 'sonner';
import { Plane, Plus, Trash2 } from 'lucide-react';
import styles from './BookingDetails.module.css';

export const BookingDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [flight, setFlight] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [classType, setClassType] = useState('Economy');
  const [passengers, setPassengers] = useState([
    { passengerName: '', age: '', gender: 'Male' }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      toast.error('Please login to book a flight');
      navigate('/login');
      return;
    }

    const fetchFlight = async () => {
      try {
        const data = await flightService.getById(id);
        setFlight(data);
      } catch (error) {
        console.error(error);
        toast.error('Failed to load flight details');
      } finally {
        setIsLoading(false);
      }
    };
    fetchFlight();
  }, [id, user, navigate]);

  const calculateTotal = () => {
    if (!flight) return 0;
    let fare = flight.economyFare;
    if (classType === 'Business') fare = flight.businessFare;
    if (classType === 'First Class') fare = flight.firstClassFare;
    return fare * passengers.length;
  };

  const handleAddPassenger = () => {
    setPassengers([...passengers, { passengerName: '', age: '', gender: 'Male' }]);
  };

  const handleRemovePassenger = (index) => {
    if (passengers.length === 1) return;
    const updated = passengers.filter((_, i) => i !== index);
    setPassengers(updated);
  };

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.userId) {
      toast.error('User information is missing. Please log in again.');
      return;
    }

    // Validate passengers
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.passengerName.trim() || !p.age) {
        toast.error(`Please fill in all details for Passenger ${i + 1}`);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const response = await bookingService.create(user.userId, flight.flightId, classType, passengers);
      if (response.bookingStatus === 'Waiting') {
        toast.info('Added to waiting queue (No seats available right now).');
      } else {
        toast.success('Flight booked successfully!');
      }
      navigate('/bookings');
    } catch (error) {
      console.error(error);
      toast.error('Failed to book flight. Make sure you have enough wallet balance.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div className={styles.loader}>Loading flight details...</div>;
  if (!flight) return <div className={styles.loader}>Flight not found.</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Complete Your Booking</h1>

      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <Card className={styles.flightSummary}>
            <h3>Flight Summary</h3>

            <div className={styles.routeInfo}>
              <div className={styles.routeItem}>
                <span className={styles.city}>{flight.sourceAirport?.city} ({flight.sourceAirport?.airportCode})</span>
                <span className={styles.time}>{new Date(flight.departureTime).toLocaleString()}</span>
              </div>

              <div className={styles.planeIcon}>
                <Plane size={24} />
                <span className={styles.flightNum}>{flight.flightNumber}</span>
              </div>

              <div className={styles.routeItem}>
                <span className={styles.city}>{flight.destinationAirport?.city} ({flight.destinationAirport?.airportCode})</span>
                <span className={styles.time}>{new Date(flight.arrivalTime).toLocaleString()}</span>
              </div>
            </div>
          </Card>

          <Card className={styles.passengerForm}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3>Passenger Details</h3>
              <Button onClick={handleAddPassenger} size="sm" variant="secondary">
                <Plus size={16} /> Add Passenger
              </Button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <Select
                label="Class Type"
                value={classType}
                onChange={(e) => setClassType(e.target.value)}
              >
                <option value="Economy">Economy (Rs. {flight.economyFare})</option>
                <option value="Business">Business (Rs. {flight.businessFare})</option>
                <option value="First Class">First Class (Rs. {flight.firstClassFare})</option>
              </Select>

              <div className={styles.passengersList}>
                {passengers.map((p, index) => (
                  <div key={index} className={styles.passengerRow} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', marginBottom: '1rem', padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ fontSize: '0.85rem', color: '#666', marginBottom: '4px', display: 'block' }}>Name</label>
                      <input
                        type="text"
                        value={p.passengerName}
                        onChange={(e) => handlePassengerChange(index, 'passengerName', e.target.value)}
                        placeholder="Full Name"
                        style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                      />
                    </div>
                    <div style={{ width: '80px' }}>
                      <label style={{ fontSize: '0.85rem', color: '#666', marginBottom: '4px', display: 'block' }}>Age</label>
                      <input
                        type="number"
                        value={p.age}
                        onChange={(e) => handlePassengerChange(index, 'age', parseInt(e.target.value))}
                        min="1"
                        style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                        required
                      />
                    </div>
                    <div style={{ width: '120px' }}>
                      <label style={{ fontSize: '0.85rem', color: '#666', marginBottom: '4px', display: 'block' }}>Gender</label>
                      <select
                        value={p.gender}
                        onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                        style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                    {passengers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemovePassenger(index)}
                        style={{ background: '#fee2e2', color: '#ef4444', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </form>
          </Card>
        </div>

        <div className={styles.rightCol}>
          <Card className={styles.priceSummary}>
            <h3>Fare Summary</h3>
            <div className={styles.priceRow}>
              <span>Base Fare x {passengers.length}</span>
              <span>Rs. {calculateTotal()}</span>
            </div>
            <div className={styles.priceRow}>
              <span>Taxes & Fees</span>
              <span>Rs. 0</span>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.totalRow}>
              <span>Total Amount</span>
              <span>Rs. {calculateTotal()}</span>
            </div>

            <Button
              className={styles.bookBtn}
              size="lg"
              onClick={handleSubmit}
              isLoading={isSubmitting}
            >
              Confirm Booking
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
