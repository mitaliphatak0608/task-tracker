import axios from 'axios';

// This creates a base instance so we only have to type the endpoints (like '/') later
const API = axios.create({
  baseURL: 'http://localhost:5000/api/tasks',
});

export default API;