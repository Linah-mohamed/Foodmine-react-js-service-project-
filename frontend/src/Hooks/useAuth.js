import { useState, createContext, useContext } from 'react';
import * as userService from '../services/userService';
import { toast } from 'react-toastify';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(userService.getUser());

  const login = async (email, password) => {
    try {
      const user = await userService.login(email, password);
      setUser(user);
      toast.success('Login Successful');
    } catch (err) {
      toast.error(err.response.data);
    }
  };

  const register = async data => {
    try {
      const user = await userService.register(data);
      setUser(user);
      toast.success('Register Successful');
    } catch (err) {
      toast.error(err.response.data);
    }
  };

  const logout = () => {
    // Clear user-specific cart when logging out
    const userId = user?.id || user?.email;
    if (userId) {
      localStorage.removeItem(`cart-${userId}`);
    }
    // Also clear guest cart
    localStorage.removeItem('cart-guest');
    
    userService.logout();
    setUser(null);
    toast.success('Logout Successful');
  };

  const updateProfile = async user => {
    const updatedUser = await userService.updateProfile(user);
    toast.success('Profile Update Was Successful');
    if (updatedUser) setUser(updatedUser);
  };


  const changePassword = async passwords => {
    try {
      await userService.changePassword(passwords);
      toast.success('Password changed successfully');
    } catch (err) {
      toast.error(err.response?.data || 'Password change failed');
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, register, changePassword , updateProfile}} 
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
