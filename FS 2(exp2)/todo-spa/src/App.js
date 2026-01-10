import React, { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      // Using Date.now() for unique IDs to prevent rendering bugs
      const newTask = { id: Date.now(), text: task };
      setTodoList([...todoList, newTask]);
      setTask("");
    }
  };

  const deleteTask = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };

  // Allows pressing "Enter" to add a task
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="container">
      <div className="todo-card">
        <h2>My Tasks</h2>
        
        <div className="input-group">
          <input 
            type="text" 
            placeholder="What needs to be done?" 
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={addTask} className="add-btn">Add</button>
        </div>
        
        <ul className="task-list">
          {todoList.map((item) => (
            <li key={item.id} className="task-item">
              <span>{item.text}</span>
              <button 
                onClick={() => deleteTask(item.id)} 
                className="delete-btn"
                title="Delete task"
              >
                ✕
              </button>
            </li>
          ))}
          {todoList.length === 0 && (
            <p className="empty-state">No tasks yet. Add one above!</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;