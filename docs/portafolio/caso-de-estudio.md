# Veluna Dental · Una experiencia para conocer opciones y preparar una consulta

Español · [English](case-study.en.md)

Veluna Dental es un proyecto ficticio de portafolio que reúne servicios dentales, un orientador informativo y una agenda de demostración. Su propósito es acompañar a una persona desde una inquietud inicial hasta una consulta mejor preparada, sin presentar recomendaciones clínicas ni confundir una simulación con atención real.

[Ver demo](https://demo-veluna.fmejiadev.com/)

![Portada de Veluna Dental con la propuesta de cuidado y acceso a la agenda.](capturas/veluna-portada.webp)

## El reto

Una persona puede querer cuidar su sonrisa sin saber qué tratamiento buscar. Un catálogo organizado únicamente por nombres técnicos le exige conocer de antemano la respuesta. El reto fue presentar diez servicios con lenguaje comprensible y permitir que el visitante explorara varias alternativas a partir de sus intereses.

La experiencia también debía mostrar cómo podría solicitarse una valoración y administrarse una agenda, manteniendo claro que se trata de una clínica ficticia. El recorrido tenía que funcionar sin servicios externos, datos de pacientes ni reservas reales.

## La solución

La portada introduce una identidad cercana y conduce a servicios agrupados en cuidado y salud, estética y alineación, y función y protección. Cada ficha combina una imagen ilustrativa, una explicación y una pregunta para llevar a consulta. Cuatro categorías de productos completan el contenido de cuidado cotidiano, sin venta en línea.

El orientador permite elegir uno o varios intereses y devuelve temas para conversar durante una valoración. Si la persona indica molestias, prioriza la evaluación profesional; si todavía no sabe qué consultar, ofrece un punto de partida general. No diagnostica ni selecciona un tratamiento por ella.

Desde los servicios, productos o resultados del orientador, el visitante puede preparar un mensaje que conserva el contexto de su selección. El borrador es editable y se puede copiar. La aplicación no lo guarda ni lo envía.

La agenda añade un recorrido de dos pasos: elegir un horario e introducir datos ficticios, y revisar la solicitud antes de registrarla. La administración simulada permite confirmar, cancelar o ampliar la duración cuando hay disponibilidad. Ambas vistas comparten los datos locales del mismo navegador.

![Resultado del orientador sobre el color de los dientes, con alternativas y preparación de una consulta.](capturas/veluna-orientador.webp)

## Decisiones de implementación

El proyecto utiliza Angular, TypeScript y CSS. Las cuatro páginas se generan como HTML estático y cargan su código por ruta; Angular activa después la interacción. El contenido de servicios y productos se mantiene separado de los componentes, y las reglas del orientador y de disponibilidad cuentan con pruebas automatizadas.

La agenda utiliza almacenamiento local con validación de los registros y manejo de errores de lectura y escritura. Esta decisión permite demostrar el recorrido sin una API ni una base de datos, con un límite explícito: las solicitudes no se sincronizan entre dispositivos y las escrituras simultáneas entre pestañas no son transaccionales.

Las imágenes ilustrativas se sirven como WebP, la marca y los iconos como SVG y las fuentes desde archivos locales. Las imágenes del carrusel ofrecen variantes de tamaño para que el navegador elija según la pantalla. La paleta ciruela, coral y marfil conecta la identidad con una presentación editorial del contenido.

## Experiencia y accesibilidad

La interfaz incluye etiquetas asociadas a los campos, mensajes de error, foco visible y cambios de foco al avanzar entre pasos. Las preguntas frecuentes utilizan desplegables nativos. El movimiento respeta la preferencia de reducción de animaciones, y el carrusel se controla manualmente.

Las revisiones locales comprobaron recorridos de teclado y presentaciones móviles y de escritorio. En la mejora del carrusel se verificó que su altura permanece estable al activarse y que las tres escenas pueden recorrerse horizontalmente con teclado cuando JavaScript está desactivado. Queda un desplazamiento menor al aparecer los controles.

Estas comprobaciones describen comportamientos concretos de las versiones revisadas; no equivalen a una certificación de accesibilidad ni a mediciones de rendimiento con usuarios reales.

![Ficha de valoración dental en una ventana móvil, con explicación, pregunta y acceso al borrador.](capturas/veluna-servicio-movil.webp)

## Resultado y límites

El resultado es una demostración navegable que conecta exploración, preparación de una consulta y gestión de solicitudes ficticias. Permite mostrar tanto el recorrido del visitante como una vista administrativa, sin atribuir resultados clínicos, mejoras de conversión o impacto comercial.

Veluna Dental es ficticia. Sus imágenes no representan pacientes, profesionales, instalaciones ni resultados reales. El orientador es informativo; no diagnostica ni evalúa urgencias. No hay compras, citas reales, envío de formularios ni programación de correos o recordatorios. El acceso administrativo es simulado y no protege información: sólo deben utilizarse datos inventados.

La versión local incorpora Angular 22, con compilación y pruebas comprobadas. Las capturas corresponden a la versión local revisada el 15 de noviembre de 2026: portada, resultado del orientador, formulario de agenda y una ficha de servicio en móvil. Esta revisión acotada no comprueba todo el recorrido administrativo ni que los últimos cambios estén publicados en la demo enlazada.

![Agenda de demostración con horarios de ejemplo y formulario para datos ficticios.](capturas/veluna-agenda.webp)

[Volver al proyecto](../../README.md)
