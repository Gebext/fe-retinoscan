import { Button } from '@/components/ui/button';

interface PaginationControlsProperties {
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalFiltered: number;
  readonly startIndex: number;
  readonly itemsPerPage: number;
  readonly onPageChange: (page: number) => void;
}

export function PaginationControls({
  currentPage,
  totalPages,
  totalFiltered,
  startIndex,
  itemsPerPage,
  onPageChange
}: PaginationControlsProperties) {
  if (totalPages <= 1) return null;

  const handlePrevious = () => {
    onPageChange(Math.max(1, currentPage - 1));
  };
  const handleNext = () => {
    onPageChange(Math.min(totalPages, currentPage + 1));
  };

  const start = startIndex + 1;
  const end = Math.min(startIndex + itemsPerPage, totalFiltered);

  return (
    <div className='flex flex-col items-center justify-between space-y-2 sm:flex-row sm:space-y-0'>
      <span className='text-sm text-gray-600'>
        Showing {start} to {end} of {totalFiltered} entries
      </span>

      <div className='flex items-center space-x-2'>
        <Button variant='outline' size='sm' onClick={handlePrevious} disabled={currentPage === 1}>
          Previous
        </Button>

        <span className='text-sm text-gray-600'>
          Page {currentPage} of {totalPages}
        </span>

        <Button
          variant='outline'
          size='sm'
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
