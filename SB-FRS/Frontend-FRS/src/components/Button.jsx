import styles from './Button.module.css';

export const Button = ({ children, variant = 'primary', size = 'md', className = '', isLoading, ...props }) => {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className={styles.loader}></span>
      ) : (
        children
      )}
    </button>
  );
};
