import React, { useState } from "react";
import NavBar from "./components/NavBar/NavBar";
import ThemeButton from "./components/ThemeButton/ThemeButton";
import ProgressBar from "./components/ProgressBar/ProgressBar";
import TaskCard from "./components/TaskCard/TaskCard";
import Modal from "./components/Modal/Modal";

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      {/* NavBar */}
      <NavBar />

      <div className="card" style={{ maxWidth: "900px", margin: "50px auto", textAlign: "center" }}>
        <h1>Founder Dashboard 🚀</h1>
        <p>Welcome to your project demo!</p>

        {/* Theme Toggle Button */}
        <ThemeButton />

        {/* Modal Trigger */}
        <button className="btn" onClick={() => setShowModal(true)}>Open Modal</button>

        {/* Modal Component */}
        <Modal show={showModal} onClose={() => setShowModal(false)} title="Important Update">
          <p>This is a reusable modal component. You can put any content here!</p>
        </Modal>

        {/* Overall Progress Section */}
        <div id="progress" style={{ marginTop: "30px" }}>
          <h2>Overall Progress</h2>
          <ProgressBar percentage={85} />
          <p style={{ marginTop: "10px" }}>85% Complete</p>
        </div>

        {/* TaskCard Section */}
        <div id="tasks" style={{ marginTop: "40px" }}>
          <TaskCard 
            title="Frontend Development" 
            description="Build scalable React components." 
            progress={70} 
          />

          <TaskCard 
            title="Business Development" 
            description="Improve communication and sales strategy skills." 
            progress={40} 
          />

          <TaskCard 
            title="UI/UX Design" 
            description="Modern layouts." 
            progress={55} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;
