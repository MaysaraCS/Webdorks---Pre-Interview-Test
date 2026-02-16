import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import TaskManager from './TaskManager';
import PostsList from './PostsList';

function App() {
  // State to track which page to show
  const [currentPage, setCurrentPage] = useState('taskManager');

  return (
    <div className="App">
      {/* Navigation Buttons */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Web Developer Test</span>
          <div className="navbar-nav">
            <button 
              className={`btn ${currentPage === 'taskManager' ? 'btn-primary' : 'btn-outline-light'} me-2`}
              onClick={() => setCurrentPage('taskManager')}
            >
              Task 3: Task Manager
            </button>
            <button 
              className={`btn ${currentPage === 'postsList' ? 'btn-primary' : 'btn-outline-light'}`}
              onClick={() => setCurrentPage('postsList')}
            >
              Task 4: Posts List
            </button>
          </div>
        </div>
      </nav>

      {/* Show the selected page */}
      {currentPage === 'taskManager' && <TaskManager />}
      {currentPage === 'postsList' && <PostsList />}
    </div>
  );
}

export default App;

//resources used:
// https://www.w3schools.com/bootstrap5/bootstrap_buttons.php
// https://www.geeksforgeeks.org/mern/task-manager-app-using-express-react-and-graphql/
// https://github.com/maligaurav947/react-task-management/blob/master/src/Context/TaskDashborad.jsx
// https://jsonplaceholder.typicode.com/ - API for posts

