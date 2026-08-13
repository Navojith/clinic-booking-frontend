import { api } from './apiService';

import {
  DoctorCreateRequest,
  DoctorProfile,
  PatientCreateRequest,
  PatientProfile,
  UserProfile,
} from '@/types/profile';

export const getCurrentUser = async (): Promise<UserProfile> => {
  const response = await api.get<UserProfile>('/auth/me');

  return response.data;
};

export const getDoctorProfile = async (
  userId: string,
): Promise<DoctorProfile | null> => {
  try {
    const response = await api.get<DoctorProfile>(`/doctors/user/${userId}`);

    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return null;
    }

    throw error;
  }
};

export const getPatientProfile = async (
  userId: string,
): Promise<PatientProfile | null> => {
  try {
    const response = await api.get<PatientProfile>(`/patients/user/${userId}`);

    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return null;
    }

    throw error;
  }
};

export const createDoctorProfile = async (
  data: DoctorCreateRequest,
): Promise<DoctorProfile> => {
  const response = await api.post<DoctorProfile>('/doctors', data);

  return response.data;
};

export const createPatientProfile = async (
  data: PatientCreateRequest,
): Promise<PatientProfile> => {
  const response = await api.post<PatientProfile>('/patients', data);

  return response.data;
};

export const updateDoctorProfile = async (
  doctorId: string,
  data: Partial<DoctorCreateRequest>,
): Promise<DoctorProfile> => {
  const response = await api.patch<DoctorProfile>(`/doctors/${doctorId}`, data);

  return response.data;
};

export const updatePatientProfile = async (
  patientId: string,
  data: Partial<PatientCreateRequest>,
): Promise<PatientProfile> => {
  const response = await api.patch<PatientProfile>(
    `/patients/${patientId}`,
    data,
  );

  return response.data;
};
