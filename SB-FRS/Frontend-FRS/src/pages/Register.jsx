import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { toast } from 'sonner';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import styles from './Auth.module.css';
import { Plane } from 'lucide-react';

export const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'CUSTOMER'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (formData.password.length > 20) newErrors.password = 'Password must be at most 20 characters';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const response = await authService.register(formData);
      toast.success(response || 'Registration successful! Please login.');
      navigate('/login');
    } catch (error) {
      console.error(error);
      const message = error.response?.data || 'Registration failed. Please try again.';
      toast.error(typeof message === 'string' ? message : 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <Card className={styles.authCard}>
        <div className={styles.authHeader}>
          <div className={styles.logoWrapper}>
            <Plane className={styles.logoIcon} size={32} />
          </div>
          <h2>Create an account</h2>
          <p>Join us to book your next adventure.</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.authForm}>
          <div className="input-wrapper">
            <label className="input-label">Full Name</label>
            <input
              className={`input-field ${errors.fullName ? 'input-error' : ''}`}
              name="fullName"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange}
            />
            {errors.fullName && <span className="input-error-text">{errors.fullName}</span>}
          </div>

          <div className="input-wrapper">
            <label className="input-label">Email Address</label>
            <input
              className={`input-field ${errors.email ? 'input-error' : ''}`}
              name="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="input-error-text">{errors.email}</span>}
          </div>
          
          <div className="input-wrapper">
            <label className="input-label">Password</label>
            <input
              className={`input-field ${errors.password ? 'input-error' : ''}`}
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span className="input-error-text">{errors.password}</span>}
          </div>

          <Button type="submit" isLoading={isLoading} className={styles.submitBtn}>
            Sign Up
          </Button>
        </form>

        <p className={styles.authFooter}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </Card>
    </div>
  );
};
