import { afterNextRender, Injectable, signal } from '@angular/core';
import seed from './data/appointment-seed.json';
import { availableSlots, canExtend, folio, localDate, roomForNewAppointment, slots, validRequest, type Appointment, type AppointmentRequest, type AppointmentStatus } from './appointment-rules';
import { readAppointments, saveAppointments } from './appointment-storage';

export type AppointmentAction = { ok: true; appointment: Appointment } | { ok: false; error: string };

@Injectable({ providedIn: 'root' })
export class AppointmentStore {
  readonly appointments = signal<Appointment[]>([]);
  readonly ready = signal(false);
  readonly error = signal<string | null>(null);
  private storage: Storage | null = null;

  constructor() {
    afterNextRender(() => {
      try { this.storage = window.localStorage; this.reload(); }
      catch { this.error.set('No se pudo acceder al almacenamiento de este navegador.'); }
      this.ready.set(true);
      window.addEventListener('storage', event => { if (event.key === 'veluna-appointments-v1') this.reload(); });
    });
  }

  reload(): boolean {
    if (!this.storage) return false;
    const result = readAppointments(this.storage);
    if (!result.ok) { this.error.set(result.error); return false; }
    if (result.appointments === null) {
      const examples: Appointment[] = seed.map(example => {
        const date = new Date(); date.setDate(date.getDate() + example.dayOffset);
        while (!slots(localDate(date)).includes(example.time)) date.setDate(date.getDate() + 1);
        const request = { ...example, date: localDate(date) };
        return { ...request, id: folio(request, []), duration: 90, status: 'confirmed' };
      });
      const saved = saveAppointments(this.storage, examples);
      if (!saved.ok) { this.error.set(saved.error); return false; }
      this.appointments.set(examples);
    } else this.appointments.set(result.appointments);
    this.error.set(null);
    return true;
  }

  create(request: AppointmentRequest): AppointmentAction {
    if (!this.reload()) return this.failure();
    if (!validRequest(request) || !availableSlots(request.date, this.appointments()).includes(request.time)) return this.fail('El turno o los datos no son válidos o ya no están disponibles.');
    const items = roomForNewAppointment(this.appointments(), localDate(new Date()));
    if (!items) return this.fail('La agenda está llena; no se eliminaron citas futuras.');
    const clean = { ...request, name: request.name.trim(), email: request.email.trim(), phone: request.phone.trim() };
    const appointment: Appointment = { ...clean, id: folio(clean, items), duration: 90, status: 'pending' };
    return this.commit([...items, appointment], appointment);
  }

  setStatus(id: string, status: Extract<AppointmentStatus, 'confirmed' | 'cancelled'>): AppointmentAction {
    if (!this.reload()) return this.failure();
    const current = this.appointments().find(a => a.id === id);
    if (!current || current.status === 'cancelled' || !['confirmed', 'cancelled'].includes(status)) return this.fail('La cita ya no permite este cambio.');
    const appointment = { ...current, status };
    return this.commit(this.appointments().map(a => a.id === id ? appointment : a), appointment);
  }

  extend(id: string): AppointmentAction {
    if (!this.reload()) return this.failure();
    const current = this.appointments().find(a => a.id === id);
    if (!current || !canExtend(current, this.appointments())) return this.fail('La ampliación no está disponible.');
    const appointment: Appointment = { ...current, duration: 180 };
    return this.commit(this.appointments().map(a => a.id === id ? appointment : a), appointment);
  }

  private commit(items: Appointment[], appointment: Appointment): AppointmentAction {
    if (!this.storage) return this.fail('El almacenamiento no está disponible.');
    const result = saveAppointments(this.storage, items);
    if (!result.ok) return this.fail(result.error);
    this.appointments.set(items); this.error.set(null);
    return { ok: true, appointment };
  }
  private fail(error: string): AppointmentAction { this.error.set(error); return { ok: false, error }; }
  private failure(): AppointmentAction { return this.fail(this.error() ?? 'El almacenamiento no está disponible.'); }
}
