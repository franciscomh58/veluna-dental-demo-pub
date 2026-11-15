import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AppointmentStore } from './appointment-store';
import { canExtend, localDate, type Appointment } from './appointment-rules';

@Component({ selector: 'app-admin-page', templateUrl: './admin-page.html', changeDetection: ChangeDetectionStrategy.Eager, styleUrl: './admin-page.css' })
export class AdminPage {
  readonly store = inject(AppointmentStore);
  loggedIn = false; email = ''; password = ''; message = '';
  month = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  selected = localDate(new Date());
  readonly weekdays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  get today(): string { return localDate(new Date()); }
  get monthLabel(): string { return this.month.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }); }
  get days(): (string | null)[] {
    const first = (this.month.getDay() + 6) % 7;
    const count = new Date(this.month.getFullYear(), this.month.getMonth() + 1, 0).getDate();
    return [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => localDate(new Date(this.month.getFullYear(), this.month.getMonth(), i + 1)))];
  }
  get selectedItems(): Appointment[] { return this.store.appointments().filter(a => a.date === this.selected).sort((a, b) => a.time.localeCompare(b.time)); }
  get selectedLabel(): string { return new Date(`${this.selected}T00:00:00`).toLocaleDateString('es-MX', { dateStyle: 'full' }); }
  count(date: string): number { return this.store.appointments().filter(a => a.date === date && a.status !== 'cancelled').length; }
  blocked(date: string): boolean { return date < this.today || new Date(`${date}T00:00:00`).getDay() === 0; }
  dayLabel(date: string): string { const n = this.count(date); return `${new Date(`${date}T00:00:00`).toLocaleDateString('es-MX', { dateStyle: 'full' })}, ${n} ${n === 1 ? 'cita activa' : 'citas activas'}`; }
  changeMonth(offset: number): void { this.month = new Date(this.month.getFullYear(), this.month.getMonth() + offset, 1); }
  login(): void {
    if (this.email.trim() === 'demo@veluna.test' && this.password === 'VelunaDemo123') { this.loggedIn = true; this.message = ''; this.password = ''; this.focus('admin-title'); }
    else this.message = 'Correo o contraseña incorrectos.';
  }
  logout(): void { this.loggedIn = false; this.email = ''; this.password = ''; this.message = ''; this.focus('login-title'); }
  select(date: string): void { this.selected = date; this.message = ''; }
  canExtend(a: Appointment): boolean { return canExtend(a, this.store.appointments()); }
  status(a: Appointment, value: 'confirmed' | 'cancelled'): void { const result = this.store.setStatus(a.id, value); this.message = result.ok ? (value === 'confirmed' ? 'Cita confirmada.' : 'Cita cancelada.') : result.error; if (result.ok) this.focus('day-title'); }
  extend(a: Appointment): void { const result = this.store.extend(a.id); this.message = result.ok ? 'Cita ampliada a 180 minutos.' : result.error; if (result.ok) this.focus('day-title'); }
  private focus(id: string): void { setTimeout(() => document.getElementById(id)?.focus()); }
}
