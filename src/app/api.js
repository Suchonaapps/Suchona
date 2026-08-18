import axios from 'axios';

// React (CRA) বা Vite উভয়ের জন্য Auto URL সাপোর্ট
const baseURL = process.env.REACT_APP_API_URL || (import.meta.env && import.meta.env.VITE_API_URL) || 'https://suchona.onrender.com';

const API = axios.create({
  baseURL: baseURL,
});

export default API;