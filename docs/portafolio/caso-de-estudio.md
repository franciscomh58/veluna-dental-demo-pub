# Veluna Dental · De la inquietud a la consulta

Veluna Dental es una demo ficticia para personas que quieren conocer opciones de cuidado dental sin saber qué tratamiento buscar. Permite explorar servicios, preparar una consulta y simular una solicitud. El trabajo abarcó el recorrido, la interfaz y las reglas de la demo.

[Ver demo](https://demo-veluna.fmejiadev.com/) · [Ver código](https://github.com/franciscomh58/veluna-dental-demo-pub)

![Portada con acceso a servicios y agenda](capturas/veluna-portada.webp)

## El reto

Quien quiere cuidar su sonrisa puede desconocer los nombres de los tratamientos. Necesita entender opciones y preparar sus preguntas sin confundir información general con una recomendación clínica.

- Explicar diez servicios sin exigir conocimientos previos.
- Permitir explorar varios intereses a la vez.
- Distinguir una solicitud ficticia de una cita real.

La demostración debía incluir tanto el recorrido del visitante como una vista administrativa, sin datos de pacientes ni reservas reales.

## La solución

El recorrido conecta servicios, un orientador por intereses y un borrador editable. La agenda permite elegir un horario, revisar datos ficticios y registrar una solicitud local.

![Orientador con opciones para preparar una consulta](capturas/veluna-orientador.webp)

El orientador sugiere temas para una valoración. Si se indican molestias, prioriza la evaluación profesional; si la persona no sabe qué consultar, ofrece un punto de partida general. No diagnostica ni elige un tratamiento.

Desde los servicios, productos o resultados se puede preparar y copiar un mensaje con contexto. El borrador no se guarda ni se envía. La administración simulada permite confirmar, cancelar o ampliar citas cuando hay disponibilidad.

## Decisiones de implementación

Elegí generar las páginas como contenido estático y activar después la interacción para ofrecer una entrada legible. La agenda local permite mostrar el recorrido sin una infraestructura de reservas reales.

- Separé contenido y reglas para facilitar cambios sin duplicar lógica.
- Dividí la carga por ruta para reducir el código inicial.
- Validé los registros locales y los errores de lectura y escritura.
- Mantuve pruebas de orientador, disponibilidad y almacenamiento.

Las solicitudes se comparten entre pestañas del mismo origen, pero no entre dispositivos. Las escrituras simultáneas no son transaccionales. Esta limitación queda explícita para evitar atribuir a la demo garantías de un sistema de producción.

## Experiencia y accesibilidad

Prioricé etiquetas claras, foco visible y cambios de foco entre pasos. El diseño se adapta a móvil y respeta la preferencia de movimiento reducido.

![Ficha móvil con pregunta y acceso al borrador](capturas/veluna-servicio-movil.webp "phone")

Las revisiones locales comprobaron recorridos de teclado y vistas móviles y de escritorio. El carrusel se controla manualmente y permite recorrer sus escenas con teclado incluso sin JavaScript.

Las comprobaciones corresponden a versiones locales revisadas; no equivalen a una certificación de accesibilidad. Queda un pequeño desplazamiento al aparecer los controles del carrusel.

## Resultado y límites

La demo conecta exploración, preparación de consulta y gestión de solicitudes ficticias. La versión revisada cuenta con cuatro rutas prerenderizadas y once pruebas de reglas verificadas.

- Sin atención clínica, diagnósticos, compras ni citas reales.
- Datos ficticios locales; acceso administrativo sin autenticación real.
- Sin mediciones con usuarios ni resultados comerciales atribuidos.
- La revisión local no confirma los últimos cambios del hosting.

Las capturas proceden de la revisión local del 15 de noviembre de 2026 y se adaptaron al formato del portafolio sin reconstruir la interfaz. Las imágenes de la clínica son ilustrativas y no representan pacientes, profesionales ni resultados reales.
