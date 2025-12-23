import axios from 'axios';

export const getUser = () => {
  try {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    
    const user = JSON.parse(userStr);
    // Validate that user has at least a token or email/id to be considered valid
    if (user && (user.token || user.email || user.id)) {
      return user;
    }
    // If user data is invalid, clear it and return null
    localStorage.removeItem('user');
    return null;
  } catch (error) {
    // If parsing fails, clear invalid data and return null
    localStorage.removeItem('user');
    return null;
  }
};

export const login = async (email, password) => {
  const { data } = await axios.post('api/users/login', { email, password });
  localStorage.setItem('user', JSON.stringify(data));
  return data;
};

export const register = async registerData => {
  const { data } = await axios.post('api/users/register', registerData);
  localStorage.setItem('user', JSON.stringify(data));
  return data;
};

export const logout = () => {
  localStorage.removeItem('user');
};

export const updateProfile = async user => {
  const { data } = await axios.put('/api/users/updateProfile', user);
  localStorage.setItem('user', JSON.stringify(data));
  return data;
};

export const changePassword = async passwords => {
  await axios.put('/api/users/changePassword', passwords);
};

export const getAll = async searchTerm => {
  const url = searchTerm 
    ? `/api/users/getAll?searchTerm=${encodeURIComponent(searchTerm)}`
    : '/api/users/getAll';
  const { data } = await axios.get(url);
  return data;
};

export const toggleBlock = async userId => {
  const { data } = await axios.put('/api/users/toggleBlock/' + userId);
  return data;
};

export const getById = async userId => {
  const { data } = await axios.get('/api/users/getById/' + userId);
  return data;
};

export const updateUser = async userData => {
  const { data } = await axios.put('/api/users/update', userData);
  return data;
};

export const deleteUser = async userId => {
  const { data } = await axios.delete('/api/users/delete/' + userId);
  return data;
};
