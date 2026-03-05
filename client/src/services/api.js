import axios from 'axios';

const API_BASE = import.meta.env.PROD ? '/api' : '/api';

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' }
});

export const getTasks = () => api.get('/tasks').then(res => res.data);
export const getTask = (id) => api.get(`/tasks/${id}`).then(res => res.data);
export const createTask = (data) => api.post('/tasks', data).then(res => res.data);
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data).then(res => res.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`).then(res => res.data);

export default api;
