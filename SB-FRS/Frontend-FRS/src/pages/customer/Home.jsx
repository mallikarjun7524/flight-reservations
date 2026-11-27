import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { airportService } from '../../services/airportService';
import { CustomDropdown } from '../../components/CustomDropdown';
import { Button } from '../../components/Button';
import { PlaneTakeoff, PlaneLanding, ShieldCheck, HeartHandshake, Globe } from 'lucide-react';
import styles from './Home.module.css';

export const Home = () => {
  const [airports, setAirports] = useState([]);
  const [searchParams, setSearchParams] = useState({
    sourceCity: '',
    destCity: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAirports = async () => {
      try {
        const data = await airportService.getAll();
        // Extract unique cities
        const uniqueCities = Array.from(new Set(data.map(a => a.city)));
        setAirports(uniqueCities);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAirports();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchParams.sourceCity && searchParams.destCity) {
      navigate(`/search?source=${searchParams.sourceCity}&dest=${searchParams.destCity}`);
    }
  };

  const popularDestinations = [
    { title: "Paris, France", image: "/images/dest_paris.png", description: "Experience the city of love." },
    { title: "Bali, Indonesia", image: "/images/dest_bali.png", description: "Relax in a tropical paradise." },
    { title: "Tokyo, Japan", image: "/images/dest_tokyo.png", description: "Discover the vibrant culture." },
  ];

  return (
    <div className={styles.homeContainer}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1>Book your dream flight today.</h1>
          <p>Experience the world with premium comfort and unbeatable prices.</p>
          
          <form onSubmit={handleSearch} className={styles.searchBox}>
            <div className={styles.searchInputs}>
              <div className={styles.inputGroup} style={{ flex: 1 }}>
                <CustomDropdown
                  icon={PlaneTakeoff}
                  placeholder="Where from?"
                  options={airports}
                  value={searchParams.sourceCity}
                  onChange={(val) => setSearchParams({ ...searchParams, sourceCity: val })}
                  required
                />
              </div>

              <div className={styles.divider}></div>

              <div className={styles.inputGroup} style={{ flex: 1 }}>
                <CustomDropdown
                  icon={PlaneLanding}
                  placeholder="Where to?"
                  options={airports}
                  value={searchParams.destCity}
                  onChange={(val) => setSearchParams({ ...searchParams, destCity: val })}
                  required
                />
              </div>
            </div>
            
            <Button type="submit" size="lg" className={styles.searchBtn}>
              Search Flights
            </Button>
          </form>
        </div>
      </div>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <h2 className={styles.sectionTitle}>Why Choose AeroFlight?</h2>
        <p className={styles.sectionSubtitle}>We provide the best travel experience from booking to landing.</p>
        
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIconWrapper}>
              <ShieldCheck size={32} />
            </div>
            <h3>Best Prices Guaranteed</h3>
            <p>We offer the most competitive rates and exclusive deals you won't find anywhere else.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIconWrapper}>
              <HeartHandshake size={32} />
            </div>
            <h3>Premium Comfort</h3>
            <p>Enjoy spacious seating, world-class dining, and exceptional service on every flight.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIconWrapper}>
              <Globe size={32} />
            </div>
            <h3>Global Network</h3>
            <p>Connect to over 150 destinations worldwide with our extensive partner network.</p>
          </div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className={styles.destinationsSection}>
        <h2 className={styles.sectionTitle}>Popular Destinations</h2>
        <p className={styles.sectionSubtitle}>Get inspired for your next adventure.</p>

        <div className={styles.destGrid}>
          {popularDestinations.map((dest, idx) => (
            <div key={idx} className={styles.destCard}>
              <img src={dest.image} alt={dest.title} className={styles.destImage} />
              <div className={styles.destOverlay}>
                <h3>{dest.title}</h3>
                <p>{dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
