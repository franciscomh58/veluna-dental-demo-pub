import { describe, expect, it } from 'vitest';
import { availableSlots, canExtend, invalidRequestField, roomForNewAppointment, validRequest, type Appointment } from './appointment-rules';

const now = new Date(2026, 9, 26, 11, 30);
const appointment: Appointment = { id: 'VL-20261027-01', date: '2026-10-27', time: '10:00', duration: 90, status: 'pending', name: 'Vera Luna', email: 'vera@example.test', phone: '5551234567' };

describe('reglas de agenda', () => {
  it('identifica el primer dato inválido con las mismas reglas de almacenamiento', () => {
    expect(invalidRequestField({ ...appointment, date: '2026-11-01' })).toBe('date');
    expect(invalidRequestField({ ...appointment, email: 'vera@localhost', phone: 'abc' })).toBe('email');
    expect(invalidRequestField({ ...appointment, phone: 'abc' })).toBe('phone');
    expect(validRequest({ ...appointment, phone: 'abc' })).toBe(false);
    expect(invalidRequestField(appointment)).toBeNull();
    expect(validRequest(appointment)).toBe(true);
  });
  it('respeta horarios, días cerrados y turnos ya iniciados', () => {
    expect(availableSlots('2026-10-26', [], now)).toEqual(['13:00', '16:00', '17:30']);
    expect(availableSlots('2026-10-31', [], now)).toEqual(['10:00', '11:30', '13:00']);
    expect(availableSlots('2026-11-01', [], now)).toEqual([]);
    expect(availableSlots('2026-10-25', [], now)).toEqual([]);
  });
  it('bloquea citas activas y libera canceladas', () => {
    expect(availableSlots(appointment.date, [appointment], now)).not.toContain('10:00');
    expect(availableSlots(appointment.date, [{ ...appointment, status: 'cancelled' }], now)).toContain('10:00');
  });
  it('sólo amplía cuando hay tiempo contiguo dentro de la jornada', () => {
    expect(canExtend(appointment, [appointment])).toBe(true);
    expect(canExtend({ ...appointment, time: '13:00' }, [])).toBe(false);
    expect(canExtend({ ...appointment, time: '17:30' }, [])).toBe(false);
    expect(canExtend(appointment, [appointment, { ...appointment, id: 'other', time: '11:30' }])).toBe(false);
  });
  it('sólo retira fechas pasadas cuando hace falta capacidad', () => {
    const future = Array.from({ length: 100 }, (_, i) => ({ ...appointment, id: String(i) }));
    expect(roomForNewAppointment(future, '2026-10-26')).toBeNull();
    const withPast = [{ ...appointment, id: 'past', date: '2026-10-25' }, ...future.slice(0, 99)];
    expect(roomForNewAppointment(withPast, '2026-10-26')).toEqual(future.slice(0, 99));
    expect(roomForNewAppointment(withPast.slice(0, 99), '2026-10-26')).toEqual(withPast.slice(0, 99));
  });
});
