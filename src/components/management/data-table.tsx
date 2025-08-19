'use client';

import React, { useMemo, useState } from 'react';

import { ArrowDown, ArrowUp, Edit, Eye, MoreHorizontal, Plus, Search, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';

// --- TYPE DEFINITIONS ---

/** A constraint to ensure any data item passed to the table has an 'id' for React keys */
interface DataItem {
  id: string | number;
}

/** Defines the structure for a table column */
export interface Column<T> {
  readonly key: keyof T | string;
  readonly label: string;
  readonly sortable?: boolean;
  readonly render?: (value: T[keyof T], item: T) => React.ReactNode;
}

/** Defines the props for the DataTable component */
interface DataTableProperties<T extends DataItem> {
  /** The main title displayed in the card header. */
  readonly title: string;
  /** The array of data to display. */
  readonly data: readonly T[];
  /** The column definitions for the table. */
  readonly columns: readonly Column<T>[];
  /** Shows a loading overlay on the table. */
  readonly isLoading?: boolean;

  // Search Props
  readonly searchPlaceholder?: string;
  readonly searchValue?: string;
  readonly onSearchChange?: (query: string) => void;

  // Action Props
  readonly onAdd?: () => void;
  readonly addButtonText?: string;
  readonly onEdit?: (item: T) => void;
  readonly onDelete?: (item: T) => void;
  readonly onView?: (item: T) => void;

  // Pagination Props
  /** Number of rows per page for client-side pagination. Defaults to 10. */
  readonly rowsPerPage?: number;
  /** The current page number (for server-side pagination). */
  readonly page?: number;
  /** The total number of pages (for server-side pagination). */
  readonly pages?: number;
  /** The total number of entries in the dataset (for server-side pagination). */
  readonly total?: number;
  /** Callback for page changes (enables server-side pagination). */
  readonly onPageChange?: (page: number) => void;
}

// --- HELPER TYPE FOR SORTING ---
type SortConfig<T> = {
  key: keyof T;
  direction: 'ascending' | 'descending';
} | null;

// --- MAIN COMPONENT ---

export function DataTable<T extends DataItem>({
  title,
  data,
  columns,
  isLoading = false,
  searchPlaceholder = 'Search...',
  searchValue,
  onSearchChange,
  onAdd,
  addButtonText = 'Add New',
  onEdit,
  onDelete,
  onView,
  rowsPerPage = 10,
  page,
  pages,
  total,
  onPageChange
}: DataTableProperties<T>) {
  const [sortConfig, setSortConfig] = useState<SortConfig<T>>(null);
  const [clientCurrentPage, setClientCurrentPage] = useState(1);

  // Determine if pagination is handled server-side
  const isServerPaginated = onPageChange !== undefined;

  // --- DATA PROCESSING (SORTING & PAGINATION) ---

  const processedData = useMemo(() => {
    const sortableItems = [...data];

    // 1. Sorting Logic
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction == 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction == 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    return sortableItems;
  }, [data, sortConfig]);

  // 2. Pagination Logic
  const paginatedData = useMemo(() => {
    if (isServerPaginated) {
      return processedData; // Server sends already paginated data
    }
    const startIndex = (clientCurrentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return processedData.slice(startIndex, endIndex);
  }, [processedData, clientCurrentPage, rowsPerPage, isServerPaginated]);

  // --- HANDLERS ---

  const requestSort = (key: keyof T) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key == key && sortConfig.direction == 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
    if (!isServerPaginated) setClientCurrentPage(1); // Reset to page 1 on sort
  };

  const handlePageChange = (newPage: number) => {
    if (isServerPaginated) {
      onPageChange(newPage);
    } else {
      setClientCurrentPage(newPage);
    }
  };

  // --- PAGINATION VARIABLES ---

  const currentPage = isServerPaginated ? (page ?? 1) : clientCurrentPage;
  const totalPages = isServerPaginated ? (pages ?? 1) : Math.ceil(data.length / rowsPerPage);
  const totalEntries = isServerPaginated ? (total ?? 0) : data.length;
  const startEntry = (currentPage - 1) * (isServerPaginated ? 10 : rowsPerPage) + 1; // Assuming 10 for server-side for display
  const endEntry = Math.min(
    startEntry + (isServerPaginated ? data.length : rowsPerPage) - 1,
    totalEntries
  );

  // --- RENDER LOGIC ---

  return (
    <Card className='border-0 shadow-sm dark:bg-gray-800'>
      <CardHeader>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <CardTitle className='text-xl font-semibold'>{title}</CardTitle>
          <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4'>
            <div className='relative'>
              <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
              <Input
                placeholder={searchPlaceholder}
                className='w-full pl-10 sm:w-64'
                value={searchValue ?? ''}
                onChange={(e) => onSearchChange?.(e.target.value)}
              />
            </div>
            {onAdd && (
              <Button onClick={onAdd} className='bg-blue-600 hover:bg-blue-700'>
                <Plus className='mr-2 h-4 w-4' />
                {addButtonText}
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className='relative overflow-x-auto'>
          {/* Loading Overlay */}
          {isLoading && (
            <div className='absolute inset-0 z-10 flex items-center justify-center bg-white/50 dark:bg-gray-800/50'>
              <div className='h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent' />
            </div>
          )}

          {/* Desktop Table */}
          <div className='hidden md:block'>
            <table className='w-full text-sm'>
              <thead className='bg-gray-50 dark:bg-gray-700'>
                <tr className='border-b border-gray-200 dark:border-gray-600'>
                  {columns.map((column) => (
                    <th
                      key={String(column.key)}
                      className='px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300'
                    >
                      {column.sortable ? (
                        <button
                          type='button'
                          onClick={() => {
                            requestSort(column.key as keyof T);
                          }}
                          className='flex items-center gap-2 hover:text-gray-900 dark:hover:text-white'
                        >
                          {column.label}
                          {sortConfig?.key == column.key &&
                            (sortConfig.direction == 'ascending' ? (
                              <ArrowUp className='h-4 w-4' />
                            ) : (
                              <ArrowDown className='h-4 w-4' />
                            ))}
                        </button>
                      ) : (
                        column.label
                      )}
                    </th>
                  ))}
                  <th className='px-4 py-3 text-left font-medium text-gray-600 dark:text-gray-300'>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {!isLoading && paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length + 1} className='py-8 text-center text-gray-500'>
                      No results found.
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((item) => (
                    <tr
                      key={item.id}
                      className='border-b border-gray-100 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700/50'
                    >
                      {columns.map((column) => (
                        <td
                          key={String(column.key)}
                          className='px-4 py-3 text-gray-800 dark:text-gray-200'
                        >
                          {column.render
                            ? column.render(item[column.key as keyof T], item)
                            : (item[column.key as keyof T] as React.ReactNode)}
                        </td>
                      ))}
                      <td className='px-4 py-3'>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant='ghost' size='icon' className='h-8 w-8'>
                              <MoreHorizontal className='h-4 w-4' />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align='end'>
                            {onView && (
                              <DropdownMenuItem
                                onClick={() => {
                                  onView(item);
                                }}
                              >
                                <Eye className='mr-2 h-4 w-4' />
                                View
                              </DropdownMenuItem>
                            )}
                            {onEdit && (
                              <DropdownMenuItem
                                onClick={() => {
                                  onEdit(item);
                                }}
                              >
                                <Edit className='mr-2 h-4 w-4' />
                                Edit
                              </DropdownMenuItem>
                            )}
                            {onDelete && (
                              <DropdownMenuItem
                                onClick={() => {
                                  onDelete(item);
                                }}
                                className='text-red-600'
                              >
                                <Trash2 className='mr-2 h-4 w-4' />
                                Delete
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className='space-y-4 md:hidden'>
            {!isLoading && paginatedData.length === 0 ? (
              <div className='py-8 text-center text-gray-500'>No results found.</div>
            ) : (
              paginatedData.map((item) => (
                <Card key={item.id} className='p-4'>
                  <div className='flex items-center justify-between'>
                    <div className='space-y-2'>
                      {columns.slice(0, 2).map((column) => (
                        <div key={String(column.key)}>
                          <p className='text-xs font-medium text-gray-500'>{column.label}</p>
                          <p className='text-sm text-gray-800 dark:text-gray-200'>
                            {column.render
                              ? column.render(item[column.key as keyof T], item)
                              : (item[column.key as keyof T] as React.ReactNode)}
                          </p>
                        </div>
                      ))}
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant='ghost' size='icon' className='h-8 w-8'>
                          <MoreHorizontal className='h-4 w-4' />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align='end'>
                        {onView && (
                          <DropdownMenuItem
                            onClick={() => {
                              onView(item);
                            }}
                          >
                            <Eye className='mr-2 h-4 w-4' />
                            View
                          </DropdownMenuItem>
                        )}
                        {onEdit && (
                          <DropdownMenuItem
                            onClick={() => {
                              onEdit(item);
                            }}
                          >
                            <Edit className='mr-2 h-4 w-4' />
                            Edit
                          </DropdownMenuItem>
                        )}
                        {onDelete && (
                          <DropdownMenuItem
                            onClick={() => {
                              onDelete(item);
                            }}
                            className='text-red-600'
                          >
                            <Trash2 className='mr-2 h-4 w-4' />
                            Delete
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className='mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row'>
            <div className='text-sm text-gray-600 dark:text-gray-400'>
              Showing {startEntry} to {endEntry} of {totalEntries} entries
            </div>
            <div className='flex items-center space-x-2'>
              <Button
                variant='outline'
                size='sm'
                onClick={() => {
                  handlePageChange(currentPage - 1);
                }}
                disabled={currentPage == 1}
              >
                Previous
              </Button>
              <span className='text-sm text-gray-600 dark:text-gray-400'>
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant='outline'
                size='sm'
                onClick={() => {
                  handlePageChange(currentPage + 1);
                }}
                disabled={currentPage == totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
