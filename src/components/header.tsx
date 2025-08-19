import { useMemo, useState } from 'react';

import type { ReactNode } from 'react';

import { Calendar } from 'lucide-react';

import { SearchBar } from './searchbar';
import ThemeToggle from './ui/theme-toggle';

interface HeaderProperties {
  readonly title: string;
  readonly subtitle?: string;
  readonly rightContent?: ReactNode;
}

export function Header({ title, subtitle, rightContent }: HeaderProperties) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('');

  const handleSearch = () => {
    console.log('Search triggered:', { searchQuery, searchCategory });
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchCategory('');
  };

  // ✅ Pakai useMemo supaya gak format ulang setiap render
  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(new Date());
  }, []);

  return (
    <header className='flex-shrink-0 border-b border-gray-200 bg-white px-4 py-4 lg:px-6 dark:border-gray-800 dark:bg-gray-900'>
      <div className='flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0'>
        {/* Left: Title + Subtitle */}
        <div>
          <h1 className='text-xl font-bold text-gray-900 lg:text-2xl dark:text-gray-100'>
            {title}
          </h1>
          {subtitle && (
            <p className='mt-1 text-sm text-gray-600 lg:text-base dark:text-gray-400'>{subtitle}</p>
          )}
        </div>

        {/* Right: Search + Theme + Calendar */}
        <div className='flex flex-col space-y-3 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4'>
          <SearchBar
            searchQuery={searchQuery}
            searchCategory={searchCategory}
            onSearchQueryChange={setSearchQuery}
            onSearchCategoryChange={setSearchCategory}
            onSearch={handleSearch}
            onClearSearch={handleClearSearch}
          />

          {rightContent ?? (
            <div className='flex items-center space-x-3'>
              <ThemeToggle />
              <div className='flex items-center space-x-2 rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-300'>
                <Calendar className='h-4 w-4' />
                <span>{formattedDate}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
