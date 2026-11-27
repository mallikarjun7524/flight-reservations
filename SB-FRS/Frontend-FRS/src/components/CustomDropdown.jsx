import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './CustomDropdown.module.css';

export const CustomDropdown = ({ 
  options, 
  value, 
  onChange, 
  placeholder, 
  icon: Icon,
  required
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.dropdownWrapper} ref={dropdownRef}>
      {/* Hidden input for HTML validation if required */}
      {required && (
        <input 
          type="text" 
          value={value} 
          onChange={() => {}} 
          required 
          style={{ position: 'absolute', opacity: 0, height: 0, width: 0, pointerEvents: 'none' }} 
        />
      )}
      
      <div 
        className={`${styles.dropdownHeader} ${isOpen ? styles.open : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={styles.headerContent}>
          {Icon && <Icon className={styles.icon} size={20} />}
          <span className={value ? styles.value : styles.placeholder}>
            {value || placeholder}
          </span>
        </div>
        <ChevronDown 
          size={18} 
          className={`${styles.chevron} ${isOpen ? styles.rotate : ''}`} 
        />
      </div>

      <div className={`${styles.dropdownListContainer} ${isOpen ? styles.show : ''}`}>
        <ul className={styles.dropdownList}>
          {options.map((option, idx) => (
            <li 
              key={idx}
              className={`${styles.dropdownItem} ${value === option ? styles.selected : ''}`}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
