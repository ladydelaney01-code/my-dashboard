import React from "react";
import "./ProgressBar.css";

const ProgressBar = React.memo(({ percentage }) => {
  return (
    <div className="progress-container">
      <div
        className="progress-fill"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
});

export default ProgressBar;
