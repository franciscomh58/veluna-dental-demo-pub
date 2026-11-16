# Veluna Dental · aplicación web

Angular standalone 22, TypeScript y CSS. Cuatro rutas con prerenderizado estático e interacción en el navegador. Contenido, personas y solicitudes ficticios.

## Requisitos y comandos

Usa Node.js 24 (mínimo 24.15) y npm 11. Desde este directorio:

```powershell
npm ci
npm start -- --host 127.0.0.1
```

Abre <http://127.0.0.1:4200/>. Para verificar cambios:

```powershell
npm test -- --watch=false
npm run build
```

El build se genera en `dist/veluna-dental-demo/browser/`. Esa carpeta es la raíz del sitio estático. El alojamiento debe servir las páginas prerenderizadas al abrir o recargar `/agenda`, `/privacidad` y `/admin`. Para alojar en una subruta hay que adaptar tanto `base href` como las rutas absolutas de recursos. El origen público de los metadatos se define en `src/app/page-metadata.ts`.

No se incluye configuración de despliegue. El botón de apoyo del pie de página carga una imagen desde el CDN de Buy Me a Coffee y enlaza al perfil externo. Compilar localmente no publica el sitio.

## Rutas y datos de demostración

- `/`: servicios, productos, orientador, borrador de contacto y preguntas frecuentes.
- `/agenda`: selección de horario y solicitud con datos ficticios.
- `/privacidad`: funcionamiento y límites del almacenamiento local.
- `/admin`: administración simulada, fuera de la navegación pública.

Para simular el acceso administrativo usa `demo@veluna.test` y `VelunaDemo123`. Son credenciales ficticias públicas, sin protección de información. Permiten confirmar, cancelar o ampliar solicitudes cuando hay disponibilidad.

Las solicitudes se guardan en `localStorage`, bajo la clave `veluna-appointments-v1`. Para restablecer la agenda de ejemplo, elimina sólo esa clave desde las herramientas del navegador y recarga la página. Los datos se comparten entre pestañas del mismo origen; las escrituras simultáneas no son transaccionales. No se sincronizan entre dispositivos.

El borrador de contacto sólo vive en memoria: se puede editar y copiar, pero no se guarda ni se envía. No hay API, base de datos, autenticación real, correos, pagos ni citas reales. Usa exclusivamente datos inventados.

## Código y recursos

- Contenido: `src/app/features/landing/data/site-content.ts`.
- Reglas del orientador: `src/app/features/patient-guide/guide-options.ts`.
- Agenda, almacenamiento y administración: `src/app/features/appointments/`.
- Recursos locales: `public/`; licencias tipográficas: `public/licenses/`.
- Procedencia: [ASSET-LICENSES.md](../ASSET-LICENSES.md).

Las pruebas existentes cubren reglas del orientador, disponibilidad y almacenamiento de solicitudes.
