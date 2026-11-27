import { Link } from 'react-router-dom';
import { Plane, Globe, MessageCircle, Share2, Mail, Phone, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logo}>
              <Plane size={28} />
              <span>FRS Airlines</span>
            </Link>
            <p className={styles.description}>
              Experience the world with premium comfort and unbeatable prices. Book your dream flight today and soar into the skies with FRS.
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="Website"><Globe size={18} /></a>
              <a href="#" aria-label="Community"><MessageCircle size={18} /></a>
              <a href="#" aria-label="Share"><Share2 size={18} /></a>
            </div>
          </div>

          <div className={styles.linksCol}>
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/search">Search Flights</Link></li>
              <li><Link to="/bookings">My Bookings</Link></li>
              <li><Link to="/wallet">Wallet</Link></li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Cookie Policy</a></li>
              <li><a href="#">Cancellation Policy</a></li>
            </ul>
          </div>

          <div className={styles.contactCol}>
            <h3>Contact Us</h3>
            <ul>
              <li>
                <MapPin size={16} className={styles.icon} />
                <span>123 Aviation Blvd, Tech City, IN 500001</span>
              </li>
              <li>
                <Phone size={16} className={styles.icon} />
                <span>+91 1800 123 4567</span>
              </li>
              <li>
                <Mail size={16} className={styles.icon} />
                <span>support@frsairlines.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <p>&copy; {new Date().getFullYear()} FRS Airlines. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
