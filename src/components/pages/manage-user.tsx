'use client';

import { useState } from 'react';

import type { User } from '../hooks/use-users';
import type { Column } from '../management/data-table';

import { toast } from 'sonner';

import { Badge } from '@/components/ui/badge';

// --- Hooks ---
// Custom hooks centralize all complex logic, keeping the component clean.
import { useConfirmDelete } from '../hooks/use-confirm-delete';
import { useUsers } from '../hooks/use-users';
import { DataTable } from '../management/data-table';
import { UserForm } from '../management/user-form';
import { ConfirmDeleteModal } from '../ui/confirm-delete-modal';

// --- UI Components ---

// The shape of the data submitted by the form.
// This ensures type safety when passing the onSave handler.
type UserFormData = Omit<User, 'id' | 'profile_picture'> & {
  password?: string;
};

/**
 * A page component for managing system users.
 * It orchestrates data fetching, state management, and UI components.
 */
export function ManageUsers() {
  // --- 1. HOOKS ---
  // All data-related state and API logic is handled by the useUsers hook.
  const {
    users,
    loading,
    page,
    pages,
    total,
    searchQuery,
    setPage,
    setSearchQuery,
    deleteUser,
    saveUser
  } = useUsers();

  // Handles the state and logic for the confirmation modal.
  const { isConfirmOpen, showConfirm, confirm, cancel } = useConfirmDelete();

  // --- 2. LOCAL UI STATE ---
  // State for controlling the visibility and mode (add/edit) of the UserForm.
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | undefined>();

  // --- 3. DATA TABLE COLUMNS ---
  // Defines the structure and rendering for the DataTable.
  const columns: Column<User>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (_, item) => {
        let variant: 'default' | 'destructive' | 'secondary' | 'outline' = 'secondary';
        switch (item.role) {
          case 'admin': {
            variant = 'destructive';
            break;
          }
          case 'perawat': {
            variant = 'default';
            break;
          }
          case 'dokter': {
            variant = 'outline';
            break;
          }
        }
        return <Badge variant={variant}>{item.role}</Badge>;
      }
    }
  ];

  // --- 4. HANDLERS ---
  // Functions that respond to user interactions.

  /** Opens the form, optionally populating it with user data for editing. */
  const handleOpenForm = (user?: User) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  /** Closes the form and clears any selected user data. */
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedUser(undefined);
  };

  /** Handles the form submission, calling the save logic from the hook. */
  const handleSave = async (data: UserFormData, userId?: number) => {
    await saveUser(data, userId);
    handleCloseForm(); // Close the form on successful save
  };

  /** Shows a confirmation dialog before calling the delete logic from the hook. */
  const handleDelete = (user: User) => {
    showConfirm(() => deleteUser(user.id));
  };

  /** Updates the search query and resets to the first page. */
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  // --- 5. RENDER LOGIC ---

  // Show a simple loading message only on the initial load.
  if (loading && users.length === 0) {
    return <p className='p-4 text-center text-gray-500'>Loading users...</p>;
  }

  return (
    <div className='space-y-6'>
      <header>
        <h1 className='text-2xl font-bold text-gray-900 dark:text-gray-100'>Manage Users</h1>
        <p className='mt-1 text-gray-600 dark:text-gray-400'>
          Manage system users and their permissions
        </p>
      </header>

      <DataTable
        title='System Users'
        data={users}
        columns={columns}
        isLoading={loading} // Pass loading state for a better UX on re-fetches
        page={page}
        pages={pages}
        total={total}
        searchPlaceholder='Search by name or email...'
        searchValue={searchQuery}
        onSearchChange={handleSearch}
        onPageChange={setPage}
        onAdd={() => {
          handleOpenForm();
        }} // Simplified handler for adding
        onEdit={handleOpenForm} // Re-uses the same handler for editing
        onDelete={handleDelete}
        onView={(user) => toast(`Viewing ${user.name}`)}
        addButtonText='Add User'
      />

      <UserForm
        user={selectedUser}
        open={isFormOpen}
        onClose={handleCloseForm}
        onSave={handleSave}
      />

      <ConfirmDeleteModal
        isOpen={isConfirmOpen}
        onConfirm={confirm}
        onCancel={cancel}
        message='Are you sure you want to delete this user? This action cannot be undone.'
      />
    </div>
  );
}
