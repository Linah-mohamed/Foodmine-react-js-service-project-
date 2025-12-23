import axios from 'axios';

axios.interceptors.request.use(
  req => {
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        const token = user?.token;
        if (token) {
          req.headers['Authorization'] = `Bearer ${token}`;
          console.log('[Auth Interceptor] Added Authorization header');
          console.log('[Auth Interceptor] Token (first 50 chars):', token.substring(0, 50));
          // Try to decode the token to verify it's valid JWT format
          try {
            const tokenParts = token.split('.');
            if (tokenParts.length === 3) {
              const payload = JSON.parse(atob(tokenParts[1]));
              console.log('[Auth Interceptor] Token payload:', payload);
            } else {
              console.warn('[Auth Interceptor] Token does not appear to be a valid JWT format');
            }
          } catch (e) {
            console.error('[Auth Interceptor] Error decoding token:', e);
          }
        } else {
          console.log('[Auth Interceptor] User found but no token in user object:', user);
        }
      } else {
        console.log('[Auth Interceptor] No user found in localStorage');
      }
    } catch (error) {
      console.error('[Auth Interceptor] Error reading user from localStorage:', error);
    }
    return req;
  },
  error => {
    return Promise.reject(error);
  }
);
