import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'An error occurred';
    console.error('API Error:', message);
    return Promise.reject(error);
  }
);

export const notesAPI = {
  // Get all notes
  getAllNotes: () => api.get('/notes'),
  
  // Create a note
  createNote: (noteData) => api.post('/notes', noteData),
  
  // Update a note
  updateNote: (id, noteData) => api.put(`/notes/${id}`, noteData),
  
  // Delete a note
  deleteNote: (id) => api.delete(`/notes/${id}`)
};

export default api;