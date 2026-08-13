import { UserRole } from '@/constants/common';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
}

export interface DoctorCreateRequest {
  first_name: string;
  last_name: string;
  specialty: string;
  phone?: string;
}

export interface DoctorProfile {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  specialty: string;
  phone?: string | null;
  created_at: string;
  updated_at: string;
}

export interface PatientCreateRequest {
  first_name: string;
  last_name: string;
  phone?: string;
}

export interface PatientProfile {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  phone?: string | null;
  created_at: string;
  updated_at: string;
}
