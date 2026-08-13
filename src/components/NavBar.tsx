import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

import { getCurrentUser } from '@/service/profileService';
import { logout } from '@/service/authService';
import { UserProfile } from '@/types/profile';

export default function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch {
      setUser(null);
    }
  }

  function handleLogout() {
    logout();

    setUser(null);

    navigate('/login', {
      replace: true,
    });
  }

  const initials = user
    ? user.email.split('@')[0].slice(0, 2).toUpperCase()
    : '';

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            CB
          </div>

          <span className="font-semibold tracking-tight">Clinic Booking</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/">Dashboard</NavLink>

          <NavLink to="/profile">Profile</NavLink>

          {user?.role === 'doctor' && (
            <NavLink to="/availability">Availability</NavLink>
          )}

          <NavLink to="/appointments">Appointments</NavLink>

          {user?.role === 'admin' && <NavLink to="/users">Users</NavLink>}
        </nav>

        {/* User */}
        <div className="flex items-center gap-3">
          {user && (
            <>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium">{user.email}</p>

                <Badge
                  variant="secondary"
                  className="mt-0.5 text-[10px] capitalize"
                >
                  {user.role}
                </Badge>
              </div>

              <Avatar className="h-9 w-9">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            </>
          )}

          <Button variant="ghost" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {children}
    </Link>
  );
}
