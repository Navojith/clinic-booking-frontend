import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

import {
  CalendarDays,
  Clock,
  UserRound,
  Stethoscope,
  Settings,
  ArrowRight,
  Plus,
} from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { getCurrentUser } from '@/service/profileService';
import { UserProfile } from '@/types/profile';

export default function DashboardPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(error.response?.data?.detail ?? 'Failed to load user');
      } else {
        console.error(error);
      }
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (!user) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Unable to load your dashboard.
          </p>

          <Button asChild className="mt-4">
            <Link to="/login">Go to login</Link>
          </Button>
        </div>
      </main>
    );
  }

  const firstName = user.email.split('@')[0];

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Welcome */}
        <section className="mb-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-primary">Dashboard</p>

              <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                Welcome back, {firstName}
              </h1>

              <p className="mt-2 text-muted-foreground">
                Here's what's happening with your clinic account.
              </p>
            </div>

            <Button asChild variant="outline">
              <Link to="/profile">
                <UserRound className="mr-2 h-4 w-4" />
                View profile
              </Link>
            </Button>
          </div>
        </section>

        {/* Role-specific dashboard */}
        {user.role === 'patient' && <PatientDashboard />}

        {user.role === 'doctor' && <DoctorDashboard />}

        {user.role === 'admin' && <AdminDashboard />}
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* Patient Dashboard                                                          */
/* -------------------------------------------------------------------------- */

function PatientDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={<CalendarDays className="h-5 w-5" />}
          title="Upcoming appointments"
          value="—"
          description="Your scheduled visits"
        />

        <StatCard
          icon={<Clock className="h-5 w-5" />}
          title="Next appointment"
          value="—"
          description="No appointment selected"
        />

        <StatCard
          icon={<Stethoscope className="h-5 w-5" />}
          title="Doctors"
          value="—"
          description="Available specialists"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardContent className="p-6">
            <SectionHeader
              title="Upcoming appointments"
              description="Your next scheduled appointments"
              action={
                <Button asChild size="sm">
                  <Link to="/appointments">
                    View all
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              }
            />

            <EmptyState
              icon={<CalendarDays className="h-6 w-6" />}
              title="No upcoming appointments"
              description="You don't have any appointments scheduled yet."
              action={
                <Button asChild>
                  <Link to="/appointments/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Book appointment
                  </Link>
                </Button>
              }
            />
          </CardContent>
        </Card>

        <QuickActions
          actions={[
            {
              label: 'Book appointment',
              description: 'Find a doctor and choose a time',
              href: '/appointments/new',
              icon: <Plus className="h-4 w-4" />,
            },
            {
              label: 'My appointments',
              description: 'View your appointment history',
              href: '/appointments',
              icon: <CalendarDays className="h-4 w-4" />,
            },
            {
              label: 'My profile',
              description: 'Manage your personal information',
              href: '/profile',
              icon: <UserRound className="h-4 w-4" />,
            },
          ]}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Doctor Dashboard                                                           */
/* -------------------------------------------------------------------------- */

function DoctorDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={<CalendarDays className="h-5 w-5" />}
          title="Today's appointments"
          value="—"
          description="Appointments scheduled today"
        />

        <StatCard
          icon={<Clock className="h-5 w-5" />}
          title="Next appointment"
          value="—"
          description="Your next patient"
        />

        <StatCard
          icon={<Settings className="h-5 w-5" />}
          title="Availability"
          value="—"
          description="Weekly schedule"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardContent className="p-6">
            <SectionHeader
              title="Today's appointments"
              description="Your appointments for today"
              action={
                <Button asChild size="sm" variant="outline">
                  <Link to="/appointments">
                    View all
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              }
            />

            <EmptyState
              icon={<CalendarDays className="h-6 w-6" />}
              title="No appointments today"
              description="You don't have any appointments scheduled for today."
            />
          </CardContent>
        </Card>

        <QuickActions
          actions={[
            {
              label: 'Appointments',
              description: 'Manage your patient appointments',
              href: '/appointments',
              icon: <CalendarDays className="h-4 w-4" />,
            },
            {
              label: 'Availability',
              description: 'Manage your weekly schedule',
              href: '/availability',
              icon: <Clock className="h-4 w-4" />,
            },
            {
              label: 'My profile',
              description: 'Manage your professional profile',
              href: '/profile',
              icon: <UserRound className="h-4 w-4" />,
            },
          ]}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Admin Dashboard                                                            */
/* -------------------------------------------------------------------------- */

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={<UserRound className="h-5 w-5" />}
          title="Users"
          value="—"
          description="Registered users"
        />

        <StatCard
          icon={<Stethoscope className="h-5 w-5" />}
          title="Doctors"
          value="—"
          description="Registered doctors"
        />

        <StatCard
          icon={<CalendarDays className="h-5 w-5" />}
          title="Appointments"
          value="—"
          description="Total appointments"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardContent className="p-6">
            <SectionHeader
              title="System overview"
              description="Clinic booking system overview"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <OverviewItem
                title="Users"
                description="Manage registered users and roles."
                href="/users"
                icon={<UserRound className="h-5 w-5" />}
              />

              <OverviewItem
                title="Doctors"
                description="View and manage doctor profiles."
                href="/doctors"
                icon={<Stethoscope className="h-5 w-5" />}
              />

              <OverviewItem
                title="Appointments"
                description="Review clinic appointments."
                href="/appointments"
                icon={<CalendarDays className="h-5 w-5" />}
              />

              <OverviewItem
                title="Profile"
                description="Manage your administrator account."
                href="/profile"
                icon={<Settings className="h-5 w-5" />}
              />
            </div>
          </CardContent>
        </Card>

        <QuickActions
          actions={[
            {
              label: 'Manage users',
              description: 'View registered users',
              href: '/users',
              icon: <UserRound className="h-4 w-4" />,
            },
            {
              label: 'Appointments',
              description: 'View clinic appointments',
              href: '/appointments',
              icon: <CalendarDays className="h-4 w-4" />,
            },
            {
              label: 'My profile',
              description: 'Manage your account',
              href: '/profile',
              icon: <Settings className="h-4 w-4" />,
            },
          ]}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared Components                                                          */
/* -------------------------------------------------------------------------- */

function StatCard({
  icon,
  title,
  value,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>

          <Badge variant="secondary">Overview</Badge>
        </div>

        <div className="mt-5">
          <p className="text-sm text-muted-foreground">{title}</p>

          <p className="mt-1 text-2xl font-semibold">{value}</p>

          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function SectionHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="font-semibold">{title}</h2>

        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>

      {action}
    </div>
  );
}

function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mt-6 flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        {icon}
      </div>

      <h3 className="mt-4 text-sm font-semibold">{title}</h3>

      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

function QuickActions({
  actions,
}: {
  actions: {
    label: string;
    description: string;
    href: string;
    icon: React.ReactNode;
  }[];
}) {
  return (
    <Card className="h-fit">
      <CardContent className="p-6">
        <h2 className="font-semibold">Quick actions</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Frequently used actions
        </p>

        <div className="mt-5 space-y-2">
          {actions.map((action) => (
            <Link
              key={action.href}
              to={action.href}
              className="group flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                {action.icon}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{action.label}</p>

                <p className="truncate text-xs text-muted-foreground">
                  {action.description}
                </p>
              </div>

              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function OverviewItem({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      to={href}
      className="group rounded-xl border p-5 transition-colors hover:bg-muted/50"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>

        <div>
          <h3 className="text-sm font-semibold">{title}</h3>

          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
    </Link>
  );
}

function DashboardSkeleton() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="h-8 w-64 animate-pulse rounded-md bg-muted" />

        <div className="mt-2 h-4 w-96 animate-pulse rounded-md bg-muted" />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <Card key={item}>
              <CardContent className="p-5">
                <div className="h-10 w-10 animate-pulse rounded-lg bg-muted" />

                <div className="mt-5 h-4 w-32 animate-pulse rounded bg-muted" />

                <div className="mt-2 h-7 w-16 animate-pulse rounded bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
