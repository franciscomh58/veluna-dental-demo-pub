import { describe, expect, it } from 'vitest';
import { readAppointments, saveAppointments } from './appointment-storage';
import type { Appointment } from './appointment-rules';

const item: Appointment = { id: 'VL-20261027-01', date: '2026-10-27', time: '10:00', duration: 90, status: 'pending', name: 'Vera Luna', email: 'vera@example.test', phone: '5551234567' };
function storage(initial: string | null, fails = false): Storage {
  let value = initial;
  return { getItem: () => value, setItem: (_key, next) => { if (fails) throw new Error('full'); value = next; }, removeItem: () => {}, clear: () => {}, key: () => null, length: 0 };
}
describe('persistencia de agenda', () => {
  it('rechaza datos corruptos sin reemplazarlos', () => {
    const data = storage('{invalid');
    expect(readAppointments(data).ok).toBe(false);
    expect(data.getItem('veluna-appointments-v1')).toBe('{invalid');
  });
  it('informa escritura fallida y conserva el estado anterior', () => {
    const data = storage(null, true);
    expect(saveAppointments(data, [item]).ok).toBe(false);
    expect(data.getItem('veluna-appointments-v1')).toBeNull();
  });
});
