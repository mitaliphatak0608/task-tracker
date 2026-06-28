import React from 'react';
import API from '../api';

const TaskList = ({ tasks, onTaskUpdate, onTaskDelete }) => {
  // If there are no tasks, show a simple message
  if (tasks.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '20px' }}>No tasks found. Add one above!</p>;
  }

  // Handle updating a task's status
  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    try {
      const response = await API.put(`/${task._id}`, { ...task, status: newStatus });
      onTaskUpdate(response.data); // Update the main UI state
    } catch (err) {
      console.error('Failed to update task:', err);
    }
  };

  // Handle deleting a task
  const handleDelete = async (id) => {
    try {
      await API.delete(`/${id}`);
      onTaskDelete(id); // Remove from the main UI state
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  return (
    <div>
      <h3>Your Tasks</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {tasks.map((task) => (
          <div key={task._id} style={{
            padding: '15px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            backgroundColor: task.status === 'completed' ? '#f8f9fa' : 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h4 style={{ 
                margin: '0 0 5px 0', 
                textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                color: task.status === 'completed' ? '#6c757d' : 'black'
              }}>
                {task.title}
              </h4>
              <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{task.description}</p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => handleToggleStatus(task)} 
                style={{ padding: '6px 12px', cursor: 'pointer', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: 'white' }}
              >
                {task.status === 'pending' ? 'Complete' : 'Undo'}
              </button>
              <button 
                onClick={() => handleDelete(task._id)} 
                style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;