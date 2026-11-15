import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject } from '@angular/core';
import { AppointmentStore } from './appointment-store';
import { availableSlots, invalidRequestField, localDate, type Appointment, type AppointmentRequest } from './appointment-rules';
@Component({ selector: 'app-appointment-page', templateUrl: './appointment-page.html', changeDetection: ChangeDetectionStrategy.Eager, styleUrls: ['../../../../public/styles/veluna-motion.css', './appointment-page.css'] })
export class AppointmentPage {
  readonly store = inject(AppointmentStore);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  constructor() {
    afterNextRender(() => {
      if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const image = this.host.nativeElement.querySelector<HTMLImageElement>('.visit-image img');
      if (!image || (image.complete && !image.naturalWidth)) return;
      const rect = image.getBoundingClientRect();
      if (rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth) return;
      image.classList.add('veluna-motion-pending');
      const observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting || !image.complete) return;
        if (!image.naturalWidth) {
          image.classList.remove('veluna-motion-pending');
          observer.disconnect();
          return;
        }
        image.classList.remove('veluna-motion-pending');
        image.classList.add('veluna-motion-photo');
        observer.disconnect();
      }, { threshold: .2 });
      image.addEventListener('error', () => {
        image.classList.remove('veluna-motion-pending');
        observer.disconnect();
      }, { once: true });
      image.addEventListener('load', () => {
        if (!this.destroyRef.destroyed && !image.classList.contains('veluna-motion-photo')) { observer.unobserve(image); observer.observe(image); }
      }, { once: true });
      observer.observe(image);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
  request: AppointmentRequest = { date: '', time: '', name: '', email: '', phone: '' };
  review = false; consent = false; result: Appointment | null = null; message = '';
  invalidField: keyof AppointmentRequest | null = null;
  readonly fieldErrors: Record<keyof AppointmentRequest, string> = { date: 'Elige una fecha válida de lunes a sábado.', time: 'Elige un turno disponible.', name: 'Escribe un nombre de al menos dos caracteres.', email: 'Escribe un correo válido, por ejemplo nombre@ejemplo.test.', phone: 'Escribe un teléfono con al menos siete dígitos y sólo números, espacios, +, paréntesis o guiones.' };
  get today(): string { return localDate(new Date()); }
  get times(): string[] { return availableSlots(this.request.date, this.store.appointments()); }
  update(field: keyof AppointmentRequest, event: Event): void {
    this.request[field] = (event.target as HTMLInputElement).value;
    if (field === 'date') this.request.time = '';
    this.invalidField = null;
    this.message = '';
  }
  goToRequest(): void {
    const panel = document.getElementById('solicitud');
    panel?.focus({ preventScroll: true });
    panel?.scrollIntoView();
  }
  reviewRequest(): void {
    this.invalidField = invalidRequestField(this.request);
    if (this.invalidField !== 'date' && this.invalidField !== 'time' && !this.times.includes(this.request.time)) this.invalidField = 'time';
    if (this.invalidField) { const field = this.invalidField; setTimeout(() => document.getElementById(field)?.focus()); return; }
    this.message = ''; this.review = true; this.focusStep();
  }
  edit(): void {
    this.store.reload();
    this.review = false; this.message = ''; this.focusStep();
  }
  submit(): void {
    if (!this.consent) { this.message = 'Lee y acepta el aviso de privacidad para continuar.'; return; }
    const result = this.store.create(this.request);
    if (result.ok) { this.result = result.appointment; this.message = ''; this.focusStep(); }
    else this.message = result.error;
  }
  private focusStep(): void { setTimeout(() => document.getElementById('appointment-step')?.focus()); }
  get reminder(): string {
    if (!this.result) return '';
    const date = new Date(`${this.result.date}T${this.result.time}:00`);
    date.setHours(date.getHours() - 12);
    return date.toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' });
  }
}
