import { forwardRef } from 'react';

export const Select = forwardRef(({ label, error, className = '', children, ...props }, ref) => {
  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <select
        ref={ref}
        className={`input-field ${error ? 'input-error' : ''}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
});

Select.displayName = 'Select';
