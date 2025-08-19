import { Menu } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface MobileNavButtonProperties {
  onClick: () => void;
}

export function MobileNavButton({ onClick }: MobileNavButtonProperties) {
  return (
    <div className='fixed bottom-4 left-4 z-50 lg:hidden'>
      <Button
        onClick={onClick}
        size='sm'
        className='h-10 w-10 rounded-xl border-0 bg-blue-600 p-0 text-white shadow-lg hover:bg-blue-700'
      >
        <Menu className='h-5 w-5' />
        <span className='sr-only'>Open navigation menu</span>
      </Button>
      {/* Visual indicator */}
      <div className='absolute -right-1 -bottom-1 h-3 w-3 animate-pulse rounded-full bg-blue-500'></div>
    </div>
  );
}
