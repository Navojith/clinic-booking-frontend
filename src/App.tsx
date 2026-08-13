import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LoginPage from '@/pages/LoginPage';
import ProfilePage from '@/pages/ProfilePage';

import AppLayout from '@/layouts/AppLayout';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Authenticated application */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />

          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
