import React from "react";
import "./LoadingSpinner.css";

const LoadingSpinner = ({ text = "Searching..." }) => (
  <div className="spinner-container" role="status">
    <div className="spinner-ring">
      <div /><div /><div /><div />
    </div>
    <p className="spinner-text">{text}</p>
  </div>
);

export default LoadingSpinner;