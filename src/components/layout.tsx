import { Outlet } from 'react-router-dom';

import { Header } from './header';
import { Sidebar } from './navbar';

export default function MainLayout() {
  return (
    <main className='flex min-h-[100dvh] w-full bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100'>
      <Sidebar />

      <div className='flex flex-1 flex-col overflow-hidden'>
        <Header title='Dashboard' subtitle="Welcome back! Here's your system overview." />
        <div className='flex-1 overflow-y-auto bg-gray-50 px-4 py-6 sm:px-6 lg:px-8 dark:bg-gray-900'>
          <Outlet />
        </div>
      </div>
    </main>
  );
}
