import axios from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

instance.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Evita redirecciones repetidas cuando varias solicitudes simultáneas reciben 401.
let redirectingToLogin = false;

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.clear();
      const { pathname } = window.location;
      const isAdminPath = pathname.startsWith('/admin');
      const isDoctorPath = pathname.startsWith('/doctor');
      const isPublicPath =
        pathname === '/login' ||
        pathname === '/admin/login' ||
        pathname === '/doctor/login';

      if (!isPublicPath && !redirectingToLogin) {
        redirectingToLogin = true;

        if (isAdminPath) {
          window.location.href = '/admin/login';
        } else if (isDoctorPath) {
          window.location.href = '/doctor/login';
        } else {
          window.location.href = '/login';
        }
      }
    }

    return Promise.reject(error);
  }
);

export { instance };
