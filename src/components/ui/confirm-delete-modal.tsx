interface ConfirmDeleteModalProperties {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  message?: string;
}

export function ConfirmDeleteModal({
  isOpen,
  onConfirm,
  onCancel,
  message = 'Are you sure? This action cannot be undone.'
}: ConfirmDeleteModalProperties) {
  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
      <div className='w-full max-w-sm rounded-lg bg-white p-6 shadow-lg dark:bg-gray-800'>
        <h3 className='text-lg font-semibold text-gray-900 dark:text-gray-100'>Confirm Action</h3>
        <p className='mt-2 text-sm text-gray-600 dark:text-gray-300'>{message}</p>
        <div className='mt-6 flex justify-end gap-3'>
          <button
            type='button'
            onClick={onCancel}
            className='rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
          >
            Cancel
          </button>
          <button
            type='button'
            onClick={onConfirm}
            className='rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700'
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
