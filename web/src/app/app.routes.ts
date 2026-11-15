import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/landing/landing-page').then(m => m.LandingPage), title: 'Veluna Dental | Conoce opciones para cuidar tu sonrisa', data: { description: 'Explora servicios dentales, productos de cuidado y un orientador informativo para conocer distintas opciones. Proyecto demostrativo de Veluna Dental.' } },
  { path: 'agenda', loadComponent: () => import('./features/appointments/appointment-page').then(m => m.AppointmentPage), title: 'Agenda de demostración | Veluna Dental', data: { description: 'Elige un horario y conoce cómo sería solicitar una valoración. Esta agenda es ficticia y utiliza la hora local de tu navegador.' } },
  { path: 'privacidad', loadComponent: () => import('./features/appointments/privacy-page').then(m => m.PrivacyPage), title: 'Aviso de privacidad | Veluna Dental', data: { description: 'Conoce cómo se guardan los datos localmente en esta demostración de una clínica ficticia.' } },
  { path: 'admin', loadComponent: () => import('./features/appointments/admin-page').then(m => m.AdminPage), title: 'Administración demo | Veluna Dental', data: { description: 'Administración local de demostración. El acceso es simulado y no protege información.', private: true } },
];
