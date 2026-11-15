export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled';
export interface Appointment {
  id: string; date: string; time: string; duration: 90 | 180; status: AppointmentStatus;
  name: string; email: string; phone: string;
}
export type AppointmentRequest = Pick<Appointment, 'date' | 'time' | 'name' | 'email' | 'phone'>;

export function localDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
function day(date: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const value = new Date(`${date}T00:00:00`);
  return !Number.isNaN(value.getTime()) && localDate(value) === date ? value : null;
}
function minutes(time: string): number {
  const [hours, mins] = time.split(':').map(Number);
  return hours * 60 + mins;
}
export function slots(date: string): string[] {
  const weekday = day(date)?.getDay();
  if (weekday === undefined || weekday === 0) return [];
  return weekday === 6 ? ['10:00', '11:30', '13:00'] : ['10:00', '11:30', '13:00', '16:00', '17:30'];
}
function overlaps(date: string, time: string, duration: number, items: Appointment[], exclude?: string): boolean {
  const start = minutes(time);
  return items.some(a => a.id !== exclude && a.date === date && a.status !== 'cancelled' && start < minutes(a.time) + a.duration && minutes(a.time) < start + duration);
}
export function availableSlots(date: string, items: Appointment[], now = new Date()): string[] {
  return slots(date).filter(time => new Date(`${date}T${time}:00`).getTime() > now.getTime() && !overlaps(date, time, 90, items));
}
export function canExtend(appointment: Appointment, items: Appointment[]): boolean {
  if (appointment.status === 'cancelled' || appointment.duration !== 90 || !slots(appointment.date).includes(appointment.time)) return false;
  const start = minutes(appointment.time);
  const end = start + 180;
  return (start < 15 * 60 ? end <= 14 * 60 + 30 : end <= 19 * 60) && !overlaps(appointment.date, appointment.time, 180, items, appointment.id);
}
export function invalidRequestField(value: AppointmentRequest): keyof AppointmentRequest | null {
  if (typeof value.date !== 'string' || !slots(value.date).length) return 'date';
  if (typeof value.time !== 'string' || !slots(value.date).includes(value.time)) return 'time';
  if (typeof value.name !== 'string' || value.name.trim().length < 2 || value.name.length > 120) return 'name';
  if (typeof value.email !== 'string' || value.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim())) return 'email';
  if (typeof value.phone !== 'string' || !/^[+\d\s()-]{7,25}$/.test(value.phone) || value.phone.replace(/\D/g, '').length < 7) return 'phone';
  return null;
}
export function validRequest(value: AppointmentRequest): boolean { return invalidRequestField(value) === null; }
export function validAppointments(value: unknown): value is Appointment[] {
  if (!Array.isArray(value) || value.length > 100) return false;
  const ids = new Set<string>();
  return value.every((a: Appointment) => {
    if (!a || typeof a !== 'object' || typeof a.id !== 'string' || !a.id.trim() || ids.has(a.id) ||
      !validRequest(a) || ![90, 180].includes(a.duration) || !['pending', 'confirmed', 'cancelled'].includes(a.status)) return false;
    ids.add(a.id);
    if (a.duration === 180 && !canExtend({ ...a, duration: 90, status: 'pending' }, [])) return false;
    return true;
  }) && value.every((a: Appointment) => a.status === 'cancelled' || !overlaps(a.date, a.time, a.duration, value, a.id));
}
export function folio(request: AppointmentRequest, items: Appointment[]): string {
  const initials = request.name.trim().split(/\s+/).slice(0, 2).map(part => part[0].toUpperCase()).join('');
  const prefix = `${initials}-${request.date.replaceAll('-', '')}-`;
  let sequence = 1;
  while (items.some(a => a.id === `${prefix}${String(sequence).padStart(2, '0')}`)) sequence++;
  return `${prefix}${String(sequence).padStart(2, '0')}`;
}
export function roomForNewAppointment(items: Appointment[], today: string): Appointment[] | null {
  const retained = items.length >= 100 ? items.filter(a => a.date >= today) : items;
  return retained.length < 100 ? retained : null;
}
