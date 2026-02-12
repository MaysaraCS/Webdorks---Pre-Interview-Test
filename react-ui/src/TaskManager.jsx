import React, { useState, useEffect } from 'react';

// Initial static tasks data
const initialTasks = [
  { id: 1, title: 'Learn React Hooks', completed: false },
  { id: 2, title: 'Build a todo app', completed: false },
  { id: 3, title: 'Style with Bootstrap', completed: true }
];

function TaskManager() {
  // State for storing tasks
  const [tasks, setTasks] = useState([]);
  
  // State for the new task input
  const [newTask, setNewTask] = useState('');

  // Load initial tasks when component mounts
  useEffect(() => {
    setTasks(initialTasks);
  }, []);

  // Handle adding a new task
  const handleAddTask = (e) => {
    e.preventDefault();
    
    // Validation: don't add empty tasks
    if (newTask.trim() === '') {
      alert('Please enter a task');
      return;
    }

    // Create new task object
    const task = {
      id: Date.now(), // Simple unique ID using timestamp
      title: newTask,
      completed: false
    };

    // Add task to the list
    setTasks([...tasks, task]);
    
    // Clear input field
    setNewTask('');
  };

  // Toggle task completion status
  const handleToggleComplete = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  // Delete a task
  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          {/* Header */}
          <h1 className="text-center mb-4">Task Manager</h1>

          {/* Add Task Form */}
          <div className="card mb-4">
            <div className="card-body">
              <h5 className="card-title">Add New Task</h5>
              <form onSubmit={handleAddTask}>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter a new task..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                  />
                  <button className="btn btn-primary" type="submit">
                    Add Task
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Task Statistics */}
          <div className="alert alert-info">
            <strong>Total Tasks:</strong> {tasks.length} | 
            <strong> Completed:</strong> {tasks.filter(t => t.completed).length} | 
            <strong> Pending:</strong> {tasks.filter(t => !t.completed).length}
          </div>

          {/* Task List */}
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Task List</h5>
              
              {tasks.length === 0 ? (
                <p className="text-muted text-center">No tasks yet. Add one above!</p>
              ) : (
                <ul className="list-group">
                  {tasks.map(task => (
                    <li 
                      key={task.id} 
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => handleToggleComplete(task.id)}
                          id={`task-${task.id}`}
                        />
                        <label 
                          className={`form-check-label ${task.completed ? 'text-decoration-line-through text-muted' : ''}`}
                          htmlFor={`task-${task.id}`}
                        >
                          {task.title}
                        </label>
                      </div>
                      
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskManager;