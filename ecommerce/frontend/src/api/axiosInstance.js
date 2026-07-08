import axios from 'axios';

// One shared axios instance — all API calls go through here
const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000',
});

// Before every request, automatically attach the JWT token if the user is logged in
axiosInstance.interceptors.request.use((config) => {
  const userData = localStorage.getItem('shopease_user');
  if (userData) {
    const { token } = JSON.parse(userData);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default axiosInstance;
