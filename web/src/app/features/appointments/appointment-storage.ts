import { validAppointments, type Appointment } from './appointment-rules';

export const STORAGE_KEY = 'veluna-appointments-v1';
export type StorageResult = { ok: true; appointments: Appointment[] | null } | { ok: false; error: string };
export function readAppointments(storage: Storage): StorageResult {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) return { ok: true, appointments: null };
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== 'object' || !('version' in data) || data.version !== 1 || !('appointments' in data) || !validAppointments(data.appointments)) {
      return { ok: false, error: 'Los datos locales de la agenda son inválidos; no se modificaron.' };
    }
    return { ok: true, appointments: data.appointments };
  } catch {
    return { ok: false, error: 'No se pudieron leer los datos locales de la agenda.' };
  }
}
export function saveAppointments(storage: Storage, appointments: Appointment[]): StorageResult {
  if (!validAppointments(appointments)) return { ok: false, error: 'Los datos de la agenda son inválidos.' };
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, appointments }));
    return { ok: true, appointments };
  } catch {
    return { ok: false, error: 'No se pudo guardar la agenda en este navegador.' };
  }
}
