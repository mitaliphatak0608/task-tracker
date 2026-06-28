import React, { useState } from 'react';
import API from '../api';

const TaskForm = ({ onTaskAdded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing
    setError('');

    // Mandatory Feature: Form Validation
    if (!title.trim()) {
      setError('Task title is required!');
      return;
    }

    try {
      // Send data to the backend
      const response = await API.post('/', { title, description });
      
      // Update the UI instantly without a page refresh
      onTaskAdded(response.data);
      
      // Clear the form
      setTitle('');
      setDescription('');
    } catch (err) {
      console.error(err);
      setError('Failed to add task. Please try again.');
    }
  };

  return (
    <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h3>Add a New Task</h3>
      
      {/* Display validation errors if any */}
      {error && <p style={{ color: 'red', margin: '5px 0' }}>{error}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="text"
          placeholder="Task Title (Required) *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '8px' }}
        />
        <textarea
          placeholder="Task Description (Optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: '8px', minHeight: '60px' }}
        />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;