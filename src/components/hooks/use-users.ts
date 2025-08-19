import { useCallback, useEffect, useState } from 'react';

import Cookies from 'js-cookie';
import { toast } from 'sonner';

import { useDebounce } from './use-debounce';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'perawat' | 'dokter';
  profile_picture?: string;
}

// The shape of the data submitted by the form
export type UserFormData = Omit<User, 'id' | 'profile_picture'> & {
  password?: string;
};

interface UserApiResponse {
  success: boolean;
  users: User[];
  page: number;
  pages: number;
  total: number;
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const token = Cookies.get('token');
      const url = `http://127.0.0.1:5050/users?page=${page}&search=${encodeURIComponent(
        debouncedSearchQuery
      )}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token ?? ''}` }
      });

      if (!response.ok) throw new Error('Network response was not ok.');

      const data = (await response.json()) as UserApiResponse;
      if (data.success) {
        setUsers(data.users);
        setPage(data.page);
        setPages(data.pages);
        setTotal(data.total);
      } else {
        throw new Error('Failed to fetch users from API.');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error(error instanceof Error ? error.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearchQuery]);

  useEffect(() => {
    void fetchUsers();
  }, [fetchUsers]);

  const saveUser = async (data: UserFormData, userId?: number) => {
    const isEditMode = !!userId;
    const url = isEditMode
      ? `http://127.0.0.1:5050/users/${userId}`
      : 'http://127.0.0.1:5050/users';
    const method = isEditMode ? 'PATCH' : 'POST';

    try {
      const token = Cookies.get('token');
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token ?? ''}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        const errorData = (await response.json()) as { message?: string };
        throw new Error(errorData.message ?? 'Failed to save user.');
      }
      await fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
      throw error;
    }
  };

  const deleteUser = async (userId: number) => {
    try {
      const token = Cookies.get('token');
      const response = await fetch(`http://127.0.0.1:5050/users/${userId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token ?? ''}` }
      });

      if (!response.ok) throw new Error('Failed to delete user');

      toast.success('User has been deleted successfully.');
      await fetchUsers();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete user');
    }
  };

  // --- THE FIX IS HERE ---
  // Add 'saveUser' to the returned object.
  return {
    users,
    loading,
    page,
    pages,
    total,
    searchQuery,
    setPage,
    setSearchQuery,
    deleteUser,
    saveUser, // <-- EXPORT THE FUNCTION
    refreshUsers: fetchUsers
  };
}
