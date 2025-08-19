import { Search, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface SearchBarProperties {
  searchQuery: string;
  searchCategory: string;
  onSearchQueryChange: (query: string) => void;
  onSearchCategoryChange: (category: string) => void;
  onSearch: () => void;
  onClearSearch: () => void;
}

export function SearchBar({
  searchQuery,
  searchCategory,
  onSearchQueryChange,
  onSearchCategoryChange,
  onSearch,
  onClearSearch
}: SearchBarProperties) {
  return (
    <div className='flex flex-col space-y-2 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-2'>
      <div className='relative'>
        <Input
          placeholder='Search...'
          value={searchQuery}
          onChange={(e) => {
            onSearchQueryChange(e.target.value);
          }}
          className='w-full pr-20 sm:w-64'
          onKeyPress={(e) => e.key === 'Enter' && onSearch()}
        />
        <div className='absolute top-1/2 right-2 flex -translate-y-1/2 items-center space-x-1'>
          {searchQuery && (
            <Button variant='ghost' size='sm' onClick={onClearSearch} className='h-6 w-6 p-0'>
              <X className='h-3 w-3' />
            </Button>
          )}
          <Button variant='ghost' size='sm' onClick={onSearch} className='h-6 w-6 p-0'>
            <Search className='h-3 w-3' />
          </Button>
        </div>
      </div>
    </div>
  );
}
