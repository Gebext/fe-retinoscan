import { useCallback, useEffect, useMemo, useState } from 'react';

// Assuming you have a central types file

import Cookies from 'js-cookie';

import { type ExaminationRecord } from '../pages/history';
import { useDebounce } from './use-debounce';

interface ExaminationsApiResponse {
  success: boolean;
  data: ExaminationRecord[];
  // Add pagination meta if your API supports it
  page?: number;
  pages?: number;
  total?: number;
}

export function useExaminations() {
  const [examinations, setExaminations] = useState<ExaminationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [selectedDoctor, setSelectedDoctor] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState('all');
  const [selectedNurse, setSelectedNurse] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Debounce date changes to avoid rapid re-fetches if using a date range picker
  const debouncedStartDate = useDebounce(startDate, 500);
  const debouncedEndDate = useDebounce(endDate, 500);

  const fetchExaminations = useCallback(async () => {
    setLoading(true);
    try {
      const token = Cookies.get('token');
      // NOTE: Ideally, your API should handle these filters on the backend
      // Example: /history?doctor=...&patient=...&startDate=...
      const response = await fetch('http://127.0.0.1:5050/history', {
        headers: { Authorization: `Bearer ${token ?? ''}` }
      });

      if (!response.ok) throw new Error('Failed to fetch examination history');

      const apiResponse = (await response.json()) as ExaminationsApiResponse;
      if (apiResponse.success) {
        setExaminations(apiResponse.data ?? []);
        setError(null);
      } else {
        throw new Error('API returned an error');
      }
    } catch (error_) {
      setError(error_ instanceof Error ? error_.message : 'An unknown error occurred');
      setExaminations([]);
    } finally {
      setLoading(false);
    }
  }, []); // This will only run once on mount. For backend filtering, add dependencies.

  useEffect(() => {
    void fetchExaminations();
  }, [fetchExaminations]);

  // Memoized dropdown options derived from the fetched data
  const doctors = useMemo(
    () => [...new Set(examinations.map((exam) => exam.doctor_name))],
    [examinations]
  );
  const patients = useMemo(
    () => [...new Set(examinations.map((exam) => exam.patient_name))],
    [examinations]
  );
  const nurses = useMemo(
    () => [...new Set(examinations.map((exam) => exam.user_name))],
    [examinations]
  );

  // Memoized client-side filtering logic
  const filteredExaminations = useMemo(() => {
    return examinations.filter((exam) => {
      const doctorMatch = selectedDoctor === 'all' || exam.doctor_name === selectedDoctor;
      const patientMatch = selectedPatient === 'all' || exam.patient_name === selectedPatient;
      const nurseMatch = selectedNurse === 'all' || exam.user_name === selectedNurse;

      let dateMatch = true;
      if (debouncedStartDate && debouncedEndDate) {
        const examDate = new Date(exam.created_at);
        const start = new Date(debouncedStartDate);
        const end = new Date(debouncedEndDate);
        dateMatch = examDate >= start && examDate <= end;
      }
      return doctorMatch && patientMatch && nurseMatch && dateMatch;
    });
  }, [
    examinations,
    selectedDoctor,
    selectedPatient,
    selectedNurse,
    debouncedStartDate,
    debouncedEndDate
  ]);

  const resetFilters = () => {
    setSelectedDoctor('all');
    setSelectedPatient('all');
    setSelectedNurse('all');
    setStartDate('');
    setEndDate('');
  };

  return {
    loading,
    error,
    examinations,
    filteredExaminations,
    doctors,
    patients,
    nurses,
    filters: { selectedDoctor, selectedPatient, selectedNurse, startDate, endDate },
    setFilters: {
      setSelectedDoctor,
      setSelectedPatient,
      setSelectedNurse,
      setStartDate,
      setEndDate
    },
    resetFilters
  };
}
