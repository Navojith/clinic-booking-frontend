import { Outlet } from 'react-router-dom';

import Navbar from '@/components/NavBar';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <Outlet />
      </main>
    </div>
  );
}
