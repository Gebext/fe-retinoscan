'use client';

import { useState } from 'react';

import { Card, CardContent } from '@/components/ui/card';

import { EmptyState } from '../examination-history/emptystate';
import { ExaminationFilters } from '../examination-history/examinationfilters';
import { ExaminationMobileCards } from '../examination-history/examinationmobilecard';
import { ExaminationTable } from '../examination-history/examinationtable';
import { PaginationControls } from '../examination-history/paginationcontrol';
import { useExaminations } from '../hooks/use-examination';

export interface ExaminationRecord {
  readonly created_at: string;
  readonly doctor_id: number;
  readonly doctor_name: string;
  readonly id: number;
  readonly image_path: string;
  readonly patient_id: number;
  readonly patient_name: string;
  readonly probabilities: string;
  readonly result: string;
  readonly user_id: number;
  readonly user_name: string;
}

// FIX: Moved getSeverityColor to the outer scope to satisfy unicorn/consistent-function-scoping
const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'No DR': {
      return 'bg-green-100 text-green-800 border-green-200';
    }
    case 'Mild': {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
    case 'Moderate': {
      return 'bg-orange-100 text-orange-800 border-orange-200';
    }
    case 'Severe': {
      return 'bg-red-100 text-red-800 border-red-200';
    }
    default: {
      return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }
};

export function ExaminationHistory() {
  const {
    loading,
    error,
    examinations,
    filteredExaminations,
    doctors,
    patients,
    nurses,
    filters,
    setFilters,
    resetFilters
  } = useExaminations();

  const [selectedExamination, setSelectedExamination] = useState<ExaminationRecord | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Pagination logic now works on the filtered data
  const totalPages = Math.ceil(filteredExaminations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedExaminations = filteredExaminations.slice(startIndex, startIndex + itemsPerPage);

  const handleViewDetails = (examination: ExaminationRecord) => {
    setSelectedExamination(examination);
    // Logic to show a detail modal would go here
    console.log('Viewing details for:', examination);
  };

  // Reset both filters and pagination
  const handleReset = () => {
    resetFilters();
    setCurrentPage(1);
  };

  if (loading) {
    return <div className='p-4 text-center'>Loading examination history...</div>;
  }

  if (error) {
    return <div className='p-4 text-center text-red-600'>Error: {error}</div>;
  }

  return (
    <div className='space-y-6'>
      <header>
        <div className='mb-2 flex items-center space-x-2 text-sm text-gray-500'>
          <span>Dashboard</span>
          <span>/</span>
          <span className='text-blue-600'>Examination History</span>
        </div>
        <h1 className='text-2xl font-bold text-gray-900'>Examination History</h1>
        <p className='mt-1 text-gray-600'>
          View and manage examination records with detailed analysis
        </p>
      </header>

      <ExaminationFilters
        doctors={doctors}
        patients={patients}
        nurses={nurses}
        selectedDoctor={filters.selectedDoctor}
        selectedPatient={filters.selectedPatient}
        selectedNurse={filters.selectedNurse}
        startDate={filters.startDate}
        endDate={filters.endDate}
        totalFiltered={filteredExaminations.length}
        totalAll={examinations.length}
        onDoctorChange={setFilters.setSelectedDoctor}
        onPatientChange={setFilters.setSelectedPatient}
        onNurseChange={setFilters.setSelectedNurse}
        onStartDateChange={setFilters.setStartDate}
        onEndDateChange={setFilters.setEndDate}
        onReset={handleReset}
      />

      <Card className='border-0 shadow-sm'>
        <CardContent className='p-0'>
          {filteredExaminations.length > 0 ? (
            <>
              <ExaminationTable
                data={paginatedExaminations}
                startIndex={startIndex}
                getSeverityColor={getSeverityColor}
                onViewDetails={handleViewDetails}
              />
              <ExaminationMobileCards
                data={paginatedExaminations}
                startIndex={startIndex}
                getSeverityColor={getSeverityColor}
                onViewDetails={handleViewDetails}
              />
            </>
          ) : (
            <EmptyState />
          )}
        </CardContent>
      </Card>

      {totalPages > 1 && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          totalFiltered={filteredExaminations.length}
          startIndex={startIndex}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Your ExaminationDetailModal would go here, controlled by selectedExamination state */}
    </div>
  );
}
