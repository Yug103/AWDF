import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h3 className="error-title">Oops! Something went wrong.</h3>
      <p className="error-message">{message}</p>
      <button className="retry-button" onClick={onRetry}>Retry</button>
    </div>
  );
};

export default ErrorMessage;
