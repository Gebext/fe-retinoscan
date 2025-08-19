import { useCallback, useEffect, useState } from 'react';

import Cookies from 'js-cookie';
import { toast } from 'sonner';

import { useDebounce } from './use-debounce';

// Define the Patient interface here or import from a shared types file
export interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  lastExam: string;
  drLevel: 'No DR' | 'Mild' | 'Moderate' | 'Severe';
  status: 'Active' | 'Inactive';
  assignedDoctor: string;
  emergencyContact: string;
  medical_history?: string;
  avatar?: string;
}

interface PatientApiResponse {
  success: boolean;
  data: Patient[]; // Assuming the API returns data in a 'data' property
  page: number;
  pages: number;
  total: number;
}

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  // Debounce the search query to avoid excessive API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const token = Cookies.get('token');
      const url = `http://127.0.0.1:5050/patients?page=${page}&search=${encodeURIComponent(
        debouncedSearchQuery
      )}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token ?? ''}` }
      });

      if (!response.ok) throw new Error('Network response was not ok.');

      const apiResponse = (await response.json()) as PatientApiResponse;
      if (apiResponse.success) {
        setPatients(apiResponse.data);
        // Assuming the API provides pagination details, otherwise you'd calculate them
        setPage(apiResponse.page || 1);
        setPages(apiResponse.pages || 1);
        setTotal(apiResponse.total || 0);
      } else {
        throw new Error('Failed to fetch patients from API.');
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
      toast.error(error instanceof Error ? error.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearchQuery]);

  useEffect(() => {
    void fetchPatients();
  }, [fetchPatients]);

  const deletePatient = async (patientId: number) => {
    try {
      const token = Cookies.get('token');
      const response = await fetch(`http://127.0.0.1:5050/patients/${patientId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token ?? ''}` }
      });

      if (!response.ok) throw new Error('Failed to delete patient');

      toast.success('Patient has been deleted successfully.');
      await fetchPatients(); // Refresh the list after deletion
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete patient');
    }
  };

  return {
    patients,
    loading,
    page,
    pages,
    total,
    searchQuery,
    setPage,
    setSearchQuery,
    deletePatient,
    refreshPatients: fetchPatients
  };
}
