import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { flightService } from '../../services/flightService';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Plane, Clock, ArrowRight } from 'lucide-react';
import styles from './FlightResults.module.css';

export const FlightResults = () => {
  const [searchParams] = useSearchParams();
  const [flights, setFlights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const source = searchParams.get('source');
  const dest = searchParams.get('dest');

  useEffect(() => {
    if (!source || !dest) {
      navigate('/');
      return;
    }

    const fetchFlights = async () => {
      setIsLoading(true);
      try {
        const data = await flightService.search(source, dest);
        setFlights(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFlights();
  }, [source, dest, navigate]);

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const calculateDuration = (start, end) => {
    const diff = new Date(end) - new Date(start);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.route}>
          <h2>{source}</h2>
          <ArrowRight className={styles.arrowIcon} />
          <h2>{dest}</h2>
        </div>
        <p className={styles.subtitle}>
          {flights.length} {flights.length === 1 ? 'flight' : 'flights'} found
        </p>
      </div>

      {isLoading ? (
        <div className={styles.loader}>Searching for best flights...</div>
      ) : flights.length === 0 ? (
        <Card className={styles.noResults}>
          <Plane size={48} className={styles.emptyIcon} />
          <h3>No flights available</h3>
          <p>We couldn't find any flights for this route. Try searching for different cities.</p>
          <Link to="/">
            <Button variant="secondary" className={styles.backBtn}>Back to Search</Button>
          </Link>
        </Card>
      ) : (
        <div className={styles.flightList}>
          {flights.map(flight => (
            <Card key={flight.flightId} className={styles.flightCard}>
              <div className={styles.flightInfo}>
                <div className={styles.airline}>
                  <div className={styles.airlineLogo}><Plane size={24} /></div>
                  <div>
                    <h4>{flight.airplane?.airplaneName}</h4>
                    <span className={styles.flightNum}>{flight.flightNumber}</span>
                  </div>
                </div>

                <div className={styles.timeline}>
                  <div className={styles.timeBlock}>
                    <span className={styles.time}>{formatTime(flight.departureTime)}</span>
                    <span className={styles.city}>{flight.sourceAirport?.airportCode}</span>
                  </div>
                  
                  <div className={styles.duration}>
                    <span className={styles.durationText}>{calculateDuration(flight.departureTime, flight.arrivalTime)}</span>
                    <div className={styles.line}>
                      <Plane className={styles.planeIcon} size={16} />
                    </div>
                    <span className={styles.directText}>Direct</span>
                  </div>
                  
                  <div className={styles.timeBlock}>
                    <span className={styles.time}>{formatTime(flight.arrivalTime)}</span>
                    <span className={styles.city}>{flight.destinationAirport?.airportCode}</span>
                  </div>
                </div>
                
                <div className={styles.priceSection}>
                  <div className={styles.price}>
                    <span className={styles.currency}>Rs.</span>
                    <span className={styles.amount}>{flight.economyFare}</span>
                  </div>
                  <Link to={`/book/${flight.flightId}`}>
                    <Button>Select</Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
