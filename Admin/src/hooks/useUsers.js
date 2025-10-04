import { useState, useEffect } from 'react';
import { getUsersRequest } from '../api/userApi';
import toast from 'react-hot-toast';

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await getUsersRequest(params);
      if (response.success) {
        setUsers(response.data.users || []);
        return response.data; // Return full data including pagination info
      } else {
        setUsers(response.users || response || []);
        return response;
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch users';
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Error fetching users:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const removeUser = async (userId) => {
    try {
      // For now, just remove from local state
      // In a real app, you'd call a delete API endpoint
      setUsers(prev => prev.filter(user => user._id !== userId));
      toast.success('User removed successfully');
    } catch (err) {
      toast.error('Failed to remove user');
      console.error('Error removing user:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    removeUser,
  };
}
