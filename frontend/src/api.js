import axios from 'axios';

// This creates a base instance so we only have to type the endpoints (like '/') later
const API = axios.create({
  baseURL: 'https://task-tracker-umc4.onrender.com/api/tasks',
});

export default API;