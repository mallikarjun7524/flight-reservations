import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { authService } from '../services/authService';
import { toast } from 'sonner';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import styles from './Auth.module.css';
import { Plane } from 'lucide-react';

export const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const user = await authService.login(formData);
      toast.success('Login successful!');
      login(user);
      
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error(error);
      const message = error.response?.data || 'Invalid email or password. Please try again.';
      toast.error(typeof message === 'string' ? message : 'Invalid email or password. Please try again.');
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
          <h2>Welcome back</h2>
          <p>Please enter your details to sign in.</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.authForm}>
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
            Sign In
          </Button>
        </form>

        <p className={styles.authFooter}>
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </Card>
    </div>
  );
};
