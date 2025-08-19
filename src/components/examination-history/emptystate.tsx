import { Calendar } from 'lucide-react';

export function EmptyState() {
  return (
    <div className='py-12 text-center'>
      <Calendar className='mx-auto mb-4 h-12 w-12 text-gray-400' />
      <p className='mb-2 text-gray-600'>No examinations found</p>
      <p className='text-sm text-gray-500'>Try adjusting your filter criteria</p>
    </div>
  );
}
