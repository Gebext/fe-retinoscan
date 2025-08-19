import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner'; // ⬅️ Import Toaster

import MainLayout from './components/layout';
import Classification from './components/pages/classification';
import { Dashboard } from './components/pages/dashboard';
import { ExaminationHistory } from './components/pages/history';
import { LoginPage } from './components/pages/login';
import { ManageDoctors } from './components/pages/manage-doctor';
import { ManagePatients } from './components/pages/manage-patients';
import { ManageUsers } from './components/pages/manage-user';
import { ProtectedRoute } from './components/providers/protectedroute';
import RootProvider from './components/providers/root';

function App() {
  return (
    <BrowserRouter>
      <RootProvider>
        <Toaster richColors position='top-right' />

        <Routes>
          {/* Halaman yang butuh login */}
          <Route
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path='/manage-users' element={<ManageUsers />} />
            <Route path='/manage-doctors' element={<ManageDoctors />} />
            <Route path='/manage-patients' element={<ManagePatients />} />
            <Route path='/' element={<Dashboard />} />
            <Route path='/classification' element={<Classification />} />
            <Route path='/history' element={<ExaminationHistory />} />
          </Route>

          {/* Halaman login */}
          <Route path='/login' element={<LoginPage />} />
        </Routes>
      </RootProvider>
    </BrowserRouter>
  );
}

export default App;
