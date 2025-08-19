'use client';

import { useState } from 'react';

import type { Patient } from '../hooks/use-patients';
import type { Column } from '../management/data-table';

import { Badge } from '@/components/ui/badge';

import { useConfirmDelete } from '../hooks/use-confirm-delete';
import { usePatients } from '../hooks/use-patients';
import { DataTable } from '../management/data-table';
import { PatientForm } from '../management/patient-form';
import { ConfirmDeleteModal } from '../ui/confirm-delete-modal';

export function ManagePatients() {
  const {
    patients,
    loading,
    page,
    pages,
    total,
    searchQuery,
    setPage,
    setSearchQuery,
    deletePatient,
    refreshPatients
  } = usePatients();

  const { isConfirmOpen, showConfirm, confirm, cancel } = useConfirmDelete();
  const [selectedPatient, setSelectedPatient] = useState<Patient | undefined>();
  const [showForm, setShowForm] = useState(false);

  const columns: Column<Patient>[] = [
    { key: 'name', label: 'Name', sortable: true },
    {
      key: 'gender',
      label: 'Gender',
      sortable: true,
      // Correctly typed render function using the 'item' parameter
      render: (_, item) => (
        <Badge
          variant={
            item.gender === 'Male'
              ? 'default'
              : item.gender === 'Female'
                ? 'destructive'
                : 'secondary'
          }
        >
          {item.gender}
        </Badge>
      )
    },
    { key: 'age', label: 'Age', sortable: true },
    { key: 'phone', label: 'Phone', sortable: false },
    {
      key: 'drLevel',
      label: 'DR Level',
      sortable: true,
      render: (_, item) => {
        let variant: 'default' | 'destructive' | 'secondary' | 'outline' = 'secondary';
        switch (item.drLevel) {
          case 'No DR': {
            variant = 'default';
            break;
          }
          case 'Mild': {
            variant = 'outline';
            break;
          }
          case 'Moderate': {
            variant = 'secondary';
            break;
          }
          case 'Severe': {
            variant = 'destructive';
            break;
          }
        }
        return <Badge variant={variant}>{item.drLevel}</Badge>;
      }
    }
  ];

  const handleAdd = () => {
    setSelectedPatient(undefined);
    setShowForm(true);
  };

  const handleEdit = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowForm(true);
  };

  const handleDelete = (patient: Patient) => {
    // Show the confirmation modal and pass the delete function from the hook
    showConfirm(() => deletePatient(patient.id));
  };

  const handleSave = () => {
    setShowForm(false);
    void refreshPatients(); // Refresh data after add/edit
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1); // Reset to the first page when searching
  };

  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-2xl font-bold text-gray-900 dark:text-gray-100'>Manage Patients</h1>
        <p className='mt-1 text-gray-600 dark:text-gray-400'>
          Manage patient records and their information
        </p>
      </div>

      <DataTable
        title='Patient Records'
        data={patients}
        columns={columns}
        isLoading={loading}
        page={page}
        pages={pages}
        total={total}
        searchPlaceholder='Search by patient name...'
        searchValue={searchQuery}
        onSearchChange={handleSearch}
        onPageChange={setPage}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        addButtonText='Add Patient'
      />

      <PatientForm
        patient={selectedPatient}
        open={showForm}
        onClose={() => {
          setShowForm(false);
        }}
        onSave={handleSave}
      />

      <ConfirmDeleteModal
        isOpen={isConfirmOpen}
        onConfirm={confirm}
        onCancel={cancel}
        message='Are you sure you want to delete this patient? This action cannot be undone.'
      />
    </div>
  );
}
