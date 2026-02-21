import React from "react";
import "./ErrorMessage.css";

const ErrorMessage = ({ message, onRetry }) => (
  <div className="error-box" role="alert">
    <span className="error-icon">⚠️</span>
    <p className="error-text">{message}</p>
    {onRetry && <button className="retry-btn" onClick={onRetry}>Try Again</button>}
  </div>
);

export default ErrorMessage;