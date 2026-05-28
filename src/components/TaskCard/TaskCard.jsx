import React from "react";
import ProgressBar from "../ProgressBar/ProgressBar";
import "./TaskCard.css";

const TaskCard = ({ title, description, progress }) => {
  return (
    <div className="task-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <ProgressBar percentage={progress} />
      <p className="progress-text">{progress}% Complete</p>
    </div>
  );
};

export default TaskCard;
