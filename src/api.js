import axios from 'axios';

const API = axios.create({
    // This MUST match the port your backend terminal says it is running on (5000)
    baseURL: 'http://localhost:5000/api', 
});

// This automatically attaches the user's login token to every request
API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;