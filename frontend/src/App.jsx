import React, { useState, useEffect } from 'react';
import API from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  
  // New State for Bonus Features
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'
  const [sort, setSort] = useState('newest'); // 'newest', 'oldest'

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await API.get('/');
        setTasks(response.data);
      } catch (err) {
        console.error('Failed to fetch tasks:', err);
      }
    };
    fetchTasks();
  }, []);

  const handleTaskAdded = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const handleTaskUpdate = (updatedTask) => {
    setTasks(tasks.map(task => task._id === updatedTask._id ? updatedTask : task));
  };

  const handleTaskDelete = (taskId) => {
    setTasks(tasks.filter(task => task._id !== taskId));
  };

  // BONUS: Process tasks based on Filter and Sort states
  const processedTasks = tasks
    .filter(task => {
      if (filter === 'completed') return task.status === 'completed';
      if (filter === 'pending') return task.status === 'pending';
      return true; // 'all'
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return sort === 'newest' ? dateB - dateA : dateA - dateB;
    });

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Task Tracker</h1>
      
      <TaskForm onTaskAdded={handleTaskAdded} />
      
      {/* Control Panel for Filtering & Sorting */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', padding: '15px', backgroundColor: '#f8f9fa', border: '1px solid #ddd', borderRadius: '5px' }}>
        <div>
          <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Filter:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ccc' }}>
            <option value="all">All Tasks</option>
            <option value="pending">Pending Only</option>
            <option value="completed">Completed Only</option>
          </select>
        </div>
        <div>
          <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Sort:</label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ccc' }}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Notice we are passing 'processedTasks' here instead of 'tasks' */}
      <TaskList 
        tasks={processedTasks} 
        onTaskUpdate={handleTaskUpdate} 
        onTaskDelete={handleTaskDelete} 
      />
    </div>
  );
}

export default App;