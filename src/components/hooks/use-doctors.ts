import { useCallback, useEffect, useState } from 'react';

import Cookies from 'js-cookie';
import { toast } from 'sonner';

import { type Doctor } from '../pages/manage-doctor';
import { useDebounce } from './use-debounce';

// The shape of the data submitted by the form
export type DoctorFormData = Omit<
  Doctor,
  | 'id'
  | 'patients'
  | 'joinDate'
  | 'drLevel'
  | 'lastExam'
  | 'assignedDoctor'
  | 'emergencyContact'
  | 'medical_history'
  | 'avatar'
>;

interface DoctorApiResponse {
  success: boolean;
  data: Doctor[];
  page: number;
  pages: number;
  total: number;
}

export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const fetchDoctors = useCallback(async () => {
    setLoading(true);
    try {
      const token = Cookies.get('token');
      const url = `http://127.0.0.1:5050/doctors?page=${page}&search=${encodeURIComponent(
        debouncedSearchQuery
      )}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token ?? ''}` }
      });

      if (!response.ok) throw new Error('Network response was not ok.');

      const apiResponse = (await response.json()) as DoctorApiResponse;
      if (apiResponse.success) {
        setDoctors(apiResponse.data);
        setPage(apiResponse.page || 1);
        setPages(apiResponse.pages || 1);
        setTotal(apiResponse.total || 0);
      } else {
        throw new Error('Failed to fetch doctors from API.');
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
      toast.error(error instanceof Error ? error.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearchQuery]);

  useEffect(() => {
    void fetchDoctors();
  }, [fetchDoctors]);

  const saveDoctor = async (data: DoctorFormData, doctorId?: number) => {
    const isEditMode = !!doctorId;
    const url = isEditMode
      ? `http://127.0.0.1:5050/doctors/${doctorId}`
      : 'http://127.0.0.1:5050/doctors';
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
        throw new Error(errorData.message ?? 'Failed to save doctor.');
      }
      await fetchDoctors();
    } catch (error) {
      console.error('Error saving doctor:', error);
      throw error;
    }
  };

  const deleteDoctor = async (doctorId: number) => {
    try {
      const token = Cookies.get('token');
      const response = await fetch(`http://127.0.0.1:5050/doctors/${doctorId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token ?? ''}` }
      });

      if (!response.ok) throw new Error('Failed to delete doctor');

      toast.success('Doctor has been deleted successfully.');
      await fetchDoctors();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete doctor');
    }
  };

  return {
    doctors,
    loading,
    page,
    pages,
    total,
    searchQuery,
    setPage,
    setSearchQuery,
    deleteDoctor,
    saveDoctor,
    refreshDoctors: fetchDoctors
  };
}
