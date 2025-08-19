import { useState } from 'react';

export function useConfirmDelete() {
  const [isOpen, setIsOpen] = useState(false);
  // The callback is stored in state. Initial state is null.
  const [confirmCallback, setConfirmCallback] = useState<(() => void) | null>(null);

  // This function will be called to show the modal.
  // It receives the function that should execute on confirmation.
  const show = (callback: () => void) => {
    setConfirmCallback(() => callback); // Store the callback
    setIsOpen(true);
  };

  // This function is passed to the modal's "Confirm" button.
  const confirm = () => {
    // Safely call the callback using optional chaining.
    confirmCallback?.();
    setIsOpen(false);
  };

  // This function is passed to the modal's "Cancel" button.
  const cancel = () => {
    setConfirmCallback(null); // Clear the callback
    setIsOpen(false);
  };

  return {
    isConfirmOpen: isOpen,
    showConfirm: show,
    confirm,
    cancel
  };
}
