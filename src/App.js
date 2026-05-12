import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { text: "Setup React Project", done: true },
    { text: "Run Development Server", done: true },
    { text: "Build Dashboard UI", done: false }
  ]);

  const completed = tasks.filter(t => t.done).length;
  const progress = Math.round((completed / tasks.length) * 100);

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  return (
    <div className="App">
      <h1>Founder Dashboard 🚀</h1>
      <p>Welcome to your project demo!</p>

      <div style={{marginTop: '20px'}}>
        <h2>Progress Tracker</h2>
        <progress value={progress} max="100"></progress>
        <p>{progress}% Complete</p>
        <p>{progress === 100 ? "🎉 All tasks complete!" : "Keep going, you're doing great!"}</p>
      </div>

      <div className="task-box">
        <h2>Tasks</h2>
        <ul>
          {tasks.map((task, index) => (
            <li key={index} onClick={() => toggleTask(index)}>
              {task.done ? "✔️" : "⬜"} {task.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
