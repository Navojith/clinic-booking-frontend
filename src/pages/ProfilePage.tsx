import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

import { DoctorProfile, PatientProfile, UserProfile } from '@/types/profile';

import {
  createDoctorProfile,
  createPatientProfile,
  getCurrentUser,
  getDoctorProfile,
  getPatientProfile,
} from '@/service/profileService';

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [doctor, setDoctor] = useState<DoctorProfile | null>(null);
  const [patient, setPatient] = useState<PatientProfile | null>(null);

  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState('');

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      setLoading(true);
      setError(null);

      const currentUser = await getCurrentUser();

      setUser(currentUser);

      if (currentUser.role === 'doctor') {
        const profile = await getDoctorProfile(currentUser.id);

        setDoctor(profile);

        if (profile) {
          setFirstName(profile.first_name);
          setLastName(profile.last_name);
          setPhone(profile.phone ?? '');
          setSpecialty(profile.specialty);
        }
      }

      if (currentUser.role === 'patient') {
        const profile = await getPatientProfile(currentUser.id);

        setPatient(profile);

        if (profile) {
          setFirstName(profile.first_name);
          setLastName(profile.last_name);
          setPhone(profile.phone ?? '');
        }
      }
    } catch (error) {
      console.error(error);

      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.detail ?? 'Failed to load your profile.',
        );
      } else {
        setError('Failed to load your profile.');
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateProfile() {
    if (!user) {
      return;
    }

    try {
      setCreating(true);
      setError(null);

      if (user.role === 'doctor') {
        const profile = await createDoctorProfile({
          first_name: firstName,
          last_name: lastName,
          phone: phone || undefined,
          specialty,
        });

        setDoctor(profile);
      }

      if (user.role === 'patient') {
        const profile = await createPatientProfile({
          first_name: firstName,
          last_name: lastName,
          phone: phone || undefined,
        });

        setPatient(profile);
      }
    } catch (error) {
      console.error(error);

      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.detail ?? 'Failed to create your profile.',
        );
      } else {
        setError('Failed to create your profile.');
      }
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6">
          <div className="text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-primary" />
            <p className="text-sm text-muted-foreground">
              Loading your profile...
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6">
          <Card className="w-full max-w-md">
            <CardContent className="p-8 text-center">
              <h2 className="text-lg font-semibold">Unable to load profile</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                We couldn't retrieve your account information.
              </p>

              <Button className="mt-6" onClick={loadProfile}>
                Try again
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  const hasProfile =
    user.role === 'doctor'
      ? doctor !== null
      : user.role === 'patient'
        ? patient !== null
        : true;

  const displayName =
    doctor?.first_name || patient?.first_name || user.email.split('@')[0];

  const initials = displayName
    .split(' ')
    .map((name) => name.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-semibold text-primary-foreground shadow-sm">
              {initials}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {displayName}
                </h1>

                <Badge variant="secondary" className="capitalize">
                  {user.role}
                </Badge>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Account sidebar */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-base">Account</CardTitle>

              <CardDescription>Your account information</CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <AccountItem label="Email" value={user.email} />

              <AccountItem
                label="Role"
                value={
                  <Badge variant="outline" className="capitalize">
                    {user.role}
                  </Badge>
                }
              />

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Account ID
                </p>

                <p className="mt-2 break-all font-mono text-[11px] text-muted-foreground">
                  {user.id}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Main profile */}
          <div className="space-y-6">
            {user.role === 'admin' && (
              <Card>
                <CardHeader>
                  <CardTitle>Administrator account</CardTitle>

                  <CardDescription>
                    Your account has administrator privileges.
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="rounded-xl border bg-muted/30 p-5">
                    <p className="text-sm font-medium">
                      No additional profile required
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Administrator accounts do not require a doctor or patient
                      profile.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {user.role === 'doctor' && (
              <ProfileSection
                title="Doctor profile"
                description="Your professional information"
                exists={hasProfile}
              >
                {hasProfile ? (
                  <DoctorDetails doctor={doctor!} />
                ) : (
                  <CreateProfile
                    role="doctor"
                    firstName={firstName}
                    lastName={lastName}
                    phone={phone}
                    specialty={specialty}
                    setFirstName={setFirstName}
                    setLastName={setLastName}
                    setPhone={setPhone}
                    setSpecialty={setSpecialty}
                    onSubmit={handleCreateProfile}
                    loading={creating}
                  />
                )}
              </ProfileSection>
            )}

            {user.role === 'patient' && (
              <ProfileSection
                title="Patient profile"
                description="Your personal information"
                exists={hasProfile}
              >
                {hasProfile ? (
                  <PatientDetails patient={patient!} />
                ) : (
                  <CreateProfile
                    role="patient"
                    firstName={firstName}
                    lastName={lastName}
                    phone={phone}
                    specialty={specialty}
                    setFirstName={setFirstName}
                    setLastName={setLastName}
                    setPhone={setPhone}
                    setSpecialty={setSpecialty}
                    onSubmit={handleCreateProfile}
                    loading={creating}
                  />
                )}
              </ProfileSection>
            )}
          </div>
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* Components                                                                 */
/* -------------------------------------------------------------------------- */

function AccountItem({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>

      <div className="mt-2 text-sm">{value}</div>
    </div>
  );
}

function ProfileSection({
  title,
  description,
  exists,
  children,
}: {
  title: string;
  description: string;
  exists: boolean;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>

          <CardDescription className="mt-1">{description}</CardDescription>
        </div>

        <Badge variant={exists ? 'default' : 'outline'}>
          {exists ? 'Complete' : 'Not created'}
        </Badge>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}

function DoctorDetails({ doctor }: { doctor: DoctorProfile }) {
  return (
    <div className="grid gap-0 overflow-hidden rounded-xl border">
      <ProfileRow label="First name" value={doctor.first_name} />

      <ProfileRow label="Last name" value={doctor.last_name} />

      <ProfileRow label="Specialty" value={doctor.specialty} />

      <ProfileRow label="Phone" value={doctor.phone || 'Not provided'} />
    </div>
  );
}

function PatientDetails({ patient }: { patient: PatientProfile }) {
  return (
    <div className="grid gap-0 overflow-hidden rounded-xl border">
      <ProfileRow label="First name" value={patient.first_name} />

      <ProfileRow label="Last name" value={patient.last_name} />

      <ProfileRow label="Phone" value={patient.phone || 'Not provided'} />
    </div>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[140px_1fr] items-center border-b px-5 py-4 last:border-b-0">
      <span className="text-sm text-muted-foreground">{label}</span>

      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}

interface CreateProfileProps {
  role: 'doctor' | 'patient';

  firstName: string;
  lastName: string;
  phone: string;
  specialty: string;

  setFirstName: (value: string) => void;
  setLastName: (value: string) => void;
  setPhone: (value: string) => void;
  setSpecialty: (value: string) => void;

  onSubmit: () => void;
  loading: boolean;
}

function CreateProfile({
  role,
  firstName,
  lastName,
  phone,
  specialty,
  setFirstName,
  setLastName,
  setPhone,
  setSpecialty,
  onSubmit,
  loading,
}: CreateProfileProps) {
  return (
    <div className="rounded-xl border bg-muted/20 p-6">
      <div className="mb-6">
        <h3 className="font-medium">Create your {role} profile</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Add your information to start using the clinic booking system.
        </p>
      </div>

      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="first-name">First name</Label>

            <Input
              id="first-name"
              placeholder="John"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="last-name">Last name</Label>

            <Input
              id="last-name"
              placeholder="Doe"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>

          <Input
            id="phone"
            type="tel"
            placeholder="+94 77 123 4567"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </div>

        {role === 'doctor' && (
          <div className="space-y-2">
            <Label htmlFor="specialty">Medical specialty</Label>

            <Input
              id="specialty"
              placeholder="e.g. Cardiology"
              value={specialty}
              onChange={(event) => setSpecialty(event.target.value)}
            />
          </div>
        )}

        <div className="flex justify-end pt-2">
          <Button
            type="button"
            onClick={onSubmit}
            disabled={
              loading ||
              !firstName.trim() ||
              !lastName.trim() ||
              (role === 'doctor' && !specialty.trim())
            }
          >
            {loading ? 'Creating...' : `Create ${role} profile`}
          </Button>
        </div>
      </div>
    </div>
  );
}
