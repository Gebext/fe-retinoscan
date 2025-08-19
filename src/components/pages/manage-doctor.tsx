'use client';

import { useState } from 'react';

import type { DoctorFormData } from '../hooks/use-doctors';
import type { Column } from '../management/data-table';

import { toast } from 'sonner';

import { Badge } from '@/components/ui/badge';

import { useConfirmDelete } from '../hooks/use-confirm-delete';
import { useDoctors } from '../hooks/use-doctors';
import { DataTable } from '../management/data-table';
import { DoctorForm } from '../management/doctor-form';
import { ConfirmDeleteModal } from '../ui/confirm-delete-modal';

export interface Doctor {
  id: number;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  address: string;
  department?: string;
  experience?: number;
  status: 'Available' | 'Busy' | 'On Leave' | 'Inactive';
  specialty: string;
  licenseNumber: string;
  // Fields not managed by the form
  patients: number;
  joinDate: string;
  drLevel: 'No DR' | 'Mild' | 'Moderate' | 'Severe';
  lastExam: string;
  assignedDoctor: string;
  emergencyContact: string;
  medical_history?: string;
  avatar?: string;
}

export function ManageDoctors() {
  // --- 1. HOOKS ---
  const {
    doctors,
    loading,
    page,
    pages,
    total,
    searchQuery,
    setPage,
    setSearchQuery,
    deleteDoctor,
    saveDoctor
  } = useDoctors();

  const { isConfirmOpen, showConfirm, confirm, cancel } = useConfirmDelete();

  // --- 2. LOCAL UI STATE ---
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | undefined>();

  // --- 3. DATA TABLE COLUMNS ---
  const columns: Column<Doctor>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    {
      key: 'gender',
      label: 'Gender',
      sortable: true,
      render: (_, item) => (
        <Badge
          variant={
            item.gender === 'male'
              ? 'default'
              : item.gender === 'female'
                ? 'destructive'
                : 'secondary'
          }
        >
          {item.gender}
        </Badge>
      )
    },
    { key: 'phone', label: 'Phone', sortable: false },
    { key: 'specialty', label: 'Specialty', sortable: true }
  ];

  // --- 4. HANDLERS ---
  const handleOpenForm = (doctor?: Doctor) => {
    setSelectedDoctor(doctor);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedDoctor(undefined);
  };

  const handleSave = async (data: DoctorFormData, doctorId?: number) => {
    await saveDoctor(data, doctorId);
    handleCloseForm();
  };

  const handleDelete = (doctor: Doctor) => {
    showConfirm(() => deleteDoctor(doctor.id));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  // --- 5. RENDER LOGIC ---
  if (loading && doctors.length === 0) {
    return <p className='p-4 text-center text-gray-500'>Loading doctors...</p>;
  }

  return (
    <div className='space-y-6'>
      <header>
        <h1 className='text-2xl font-bold text-gray-900 dark:text-gray-100'>Manage Doctors</h1>
        <p className='mt-1 text-gray-600 dark:text-gray-400'>
          Manage medical staff and their information
        </p>
      </header>

      <DataTable
        title='Medical Staff'
        data={doctors}
        columns={columns}
        isLoading={loading}
        page={page}
        pages={pages}
        total={total}
        searchPlaceholder='Search by doctor name...'
        searchValue={searchQuery}
        onSearchChange={handleSearch}
        onPageChange={setPage}
        onAdd={() => {
          handleOpenForm();
        }}
        onEdit={handleOpenForm}
        onDelete={handleDelete}
        onView={(doctor) => toast(`Viewing Dr. ${doctor.name}`)}
        addButtonText='Add Doctor'
      />

      <DoctorForm
        doctor={selectedDoctor}
        open={isFormOpen}
        onClose={handleCloseForm}
        onSave={handleSave}
      />

      <ConfirmDeleteModal
        isOpen={isConfirmOpen}
        onConfirm={confirm}
        onCancel={cancel}
        message='Are you sure you want to delete this doctor? This action cannot be undone.'
      />
    </div>
  );
}
