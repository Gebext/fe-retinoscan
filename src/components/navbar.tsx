'use client';

import { useState } from 'react';

import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import Cookies from 'js-cookie';
import { Activity, Eye, Heart, History, LogOut, Stethoscope, Users } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

import { MobileNavButton } from './mobnav';

const sidebarItems = [
  { path: '/', label: 'Dashboard', icon: Activity },
  { path: '/manage-users', label: 'Manage Users', icon: Users },
  { path: '/manage-doctors', label: 'Manage Doctors', icon: Stethoscope },
  { path: '/manage-patients', label: 'Manage Patients', icon: Heart },
  { path: '/classification', label: 'Classification', icon: Eye },
  { path: '/history', label: 'Examination History', icon: History }
];

interface SidebarContentProperties {
  onClose?: () => void;
}

function SidebarContent({ onClose }: Readonly<SidebarContentProperties>) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose?.();
  };

  const handleLogout = () => {
    Cookies.remove('token');
    Cookies.remove('role');
    navigate('/login', { replace: true });
  };

  return (
    <div className='flex h-full flex-col bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100'>
      {/* Header logo */}
      <div className='border-b border-gray-200 p-6 dark:border-gray-800'>
        <div className='flex items-center space-x-3'>
          <div className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600'>
            <Eye className='h-6 w-6 text-white' />
          </div>
          <div className='min-w-0'>
            <h1 className='truncate text-lg font-bold text-gray-900 dark:text-gray-100'>
              RetinoScan
            </h1>
            <p className='truncate text-xs text-gray-500 dark:text-gray-400'>
              Advanced AI Retinal Analysis
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className='flex-1 space-y-2 overflow-y-auto p-4'>
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => {
                handleNavigate(item.path);
              }}
              className={`flex w-full items-center space-x-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-100'
              }`}
            >
              <Icon className='h-5 w-5 flex-shrink-0' />
              <span className='truncate'>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout button */}
      <div className='border-t border-gray-200 p-4 dark:border-gray-800'>
        <Button
          onClick={handleLogout}
          variant='ghost'
          className='w-full justify-start py-3 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/50 dark:hover:text-red-300'
        >
          <LogOut className='mr-2 h-4 w-4 flex-shrink-0' />
          <span className='truncate'>Logout</span>
        </Button>
      </div>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <div className='hidden w-64 border-r border-gray-200 bg-white shadow-sm lg:flex dark:border-gray-800 dark:bg-gray-900'>
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <MobileNavButton
            onClick={() => {
              setOpen(true);
            }}
          />
        </SheetTrigger>
        <SheetContent
          side='left'
          className='w-64 bg-white p-0 dark:bg-gray-900'
          aria-describedby={undefined}
        >
          <VisuallyHidden>
            <SheetTitle>Menu Navigasi</SheetTitle>
          </VisuallyHidden>

          <SidebarContent
            onClose={() => {
              setOpen(false);
            }}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
