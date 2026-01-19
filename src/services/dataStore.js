import sampleDoctors from "../assets/data/doctorsData";
import samplePatients from "../assets/data/patientData";
import sampleAppointments from "../assets/data/appoinmentsData";

const STORAGE_KEYS = {
  doctors: "dm_doctors",
  patients: "dm_patients",
  appointments: "dm_appointments",
};

const safeParse = (value, fallback) => {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch (e) {
    return fallback;
  }
};

export const ensureSeedData = () => {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem(STORAGE_KEYS.doctors)) {
    localStorage.setItem(STORAGE_KEYS.doctors, JSON.stringify(sampleDoctors));
  }
  if (!localStorage.getItem(STORAGE_KEYS.patients)) {
    localStorage.setItem(STORAGE_KEYS.patients, JSON.stringify(samplePatients));
  }
  if (!localStorage.getItem(STORAGE_KEYS.appointments)) {
    localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(sampleAppointments));
  }
};

export const getDoctors = () => {
  if (typeof window === "undefined") return sampleDoctors;
  return safeParse(localStorage.getItem(STORAGE_KEYS.doctors), sampleDoctors);
};

export const saveDoctors = (doctors) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.doctors, JSON.stringify(doctors));
};

export const getPatients = () => {
  if (typeof window === "undefined") return samplePatients;
  return safeParse(localStorage.getItem(STORAGE_KEYS.patients), samplePatients);
};

export const savePatients = (patients) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.patients, JSON.stringify(patients));
};

export const getAppointments = () => {
  if (typeof window === "undefined") return sampleAppointments;
  return safeParse(localStorage.getItem(STORAGE_KEYS.appointments), sampleAppointments);
};

export const saveAppointments = (appointments) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
};

export const addPatient = (patient) => {
  const list = getPatients();
  const exists = list.some((p) => p.patientId === patient.patientId);
  const updated = exists
    ? list.map((p) => (p.patientId === patient.patientId ? { ...p, ...patient } : p))
    : [...list, patient];
  savePatients(updated);
  return updated;
};

export const addAppointment = (appointment) => {
  const list = getAppointments();
  const updated = [...list, appointment];
  saveAppointments(updated);
  return updated;
};

export const updateAppointment = (id, updates) => {
  const list = getAppointments();
  const updated = list.map((a) => (String(a.id) === String(id) ? { ...a, ...updates } : a));
  saveAppointments(updated);
  return updated;
};

export const nextAppointmentId = () => {
  const list = getAppointments();
  const maxId = list.reduce((max, a) => Math.max(max, Number(a.id) || 0), 0);
  return maxId + 1;
};
