# Veluna Dental · Recursos de marca

La identidad existente se conserva: luna con sonrisa y lettering vectorial original. No se ha redibujado ni sustituido la tipografía. Los SVG originales de [logo principal](../../web/public/brand/veluna-wordmark-dark.svg), [logo claro](../../web/public/brand/veluna-wordmark-light.svg) y [símbolo](../../web/public/brand/veluna-symbol.svg) son la fuente de estas exportaciones.

## Vista previa

![Variantes de Veluna sobre fondos claros y oscuros](variantes.png)

Las previsualizaciones tienen fondo para mostrar el contraste; los PNG individuales son transparentes.

## Archivos y dimensiones

Todos los archivos están en [web/public/logos/veluna/](../../web/public/logos/veluna/). Cada nombre tiene una versión SVG y una PNG.

| Variante | SVG y PNG | SVG / proporción | PNG transparente | Fondo recomendado |
|---|---|---|---|---|
| Logo principal | [SVG](../../web/public/logos/veluna/veluna-principal.svg) · [PNG](../../web/public/logos/veluna/veluna-principal.png) | 440 × 120 / 11:3 | 1760 × 480 | Marfil, blanco y fondos claros |
| Logo claro | [SVG](../../web/public/logos/veluna/veluna-claro.svg) · [PNG](../../web/public/logos/veluna/veluna-claro.png) | 440 × 120 / 11:3 | 1760 × 480 | Ciruela y fondos oscuros uniformes |
| Logo monocromático | [SVG](../../web/public/logos/veluna/veluna-monocromo.svg) · [PNG](../../web/public/logos/veluna/veluna-monocromo.png) | 440 × 120 / 11:3 | 1760 × 480 | Fondo claro; una tinta ciruela |
| Símbolo principal | [SVG](../../web/public/logos/veluna/veluna-simbolo-principal.svg) · [PNG](../../web/public/logos/veluna/veluna-simbolo-principal.png) | 120 × 120 / 1:1 | 1024 × 1024 | Avatar y espacios pequeños claros |
| Símbolo claro | [SVG](../../web/public/logos/veluna/veluna-simbolo-claro.svg) · [PNG](../../web/public/logos/veluna/veluna-simbolo-claro.png) | 120 × 120 / 1:1 | 1024 × 1024 | Avatar y espacios pequeños oscuros |
| Símbolo monocromático | [SVG](../../web/public/logos/veluna/veluna-simbolo-monocromo.svg) · [PNG](../../web/public/logos/veluna/veluna-simbolo-monocromo.png) | 120 × 120 / 1:1 | 1024 × 1024 | Una tinta ciruela sobre fondo claro |

Los PNG grandes sirven para documentos y presentaciones; para web se recomienda SVG. El lettering está convertido en trazados: los SVG no requieren fuentes instaladas, imágenes incrustadas ni recursos externos.

## Colores y uso

- Ciruela: **#49243E**.
- Coral: **#F78D7B**.
- Marfil: **#FFF8F0**.

Las variantes claras cambian ciruela por marfil y conservan el acento coral. Las monocromáticas sustituyen únicamente ese acento por ciruela. No cambian trazados, separación, encuadre ni proporciones.

El marfil y el ciruela ofrecen un contraste aproximado de 12,42:1. El coral es un acento decorativo, no color de texto pequeño. Evitar fotografías recargadas detrás del logo.

Como recomendación de aplicación, dejar al menos **12 px de espacio exterior** al logo a un ancho de 164 px y escalarlo proporcionalmente. Para el símbolo, reservar un espacio exterior de al menos un cuarto de su ancho. Este aire se añade en la composición, sin recortar ni cambiar el viewBox original.

No estirar, rotar, recortar, aplicar sombras, recolorear fuera de la paleta ni recomponer las letras. El símbolo ya existía como archivo independiente: no se ha inventado una marca nueva.

## Símbolo en tamaños pequeños

<img src="../../web/public/logos/veluna/veluna-simbolo-principal.svg" width="16" height="16" alt="Símbolo de Veluna a 16 px"> 16 px ·
<img src="../../web/public/logos/veluna/veluna-simbolo-principal.svg" width="24" height="24" alt="Símbolo de Veluna a 24 px"> 24 px ·
<img src="../../web/public/logos/veluna/veluna-simbolo-principal.svg" width="32" height="32" alt="Símbolo de Veluna a 32 px"> 32 px ·
<img src="../../web/public/logos/veluna/veluna-simbolo-principal.svg" width="48" height="48" alt="Símbolo de Veluna a 48 px"> 48 px ·
<img src="../../web/public/logos/veluna/veluna-simbolo-principal.svg" width="64" height="64" alt="Símbolo de Veluna a 64 px"> 64 px

![Símbolo principal y claro a 16, 24, 32, 48 y 64 px](simbolo-tamanos.png)

A 16 px el detalle coral tiene pocos píxeles: priorizar la silueta de luna y no usar ese tamaño como versión de presentación. La hoja conserva cada tamaño real, sin ampliar artificialmente la muestra.

## Integración en la demo

La cabecera utiliza el logo principal. El pie utiliza el claro sobre ciruela; el orientador conserva también su versión clara. Las cabeceras de Agenda, Administración y Privacidad comparten el logo principal.

Las imágenes tienen dimensiones intrínsecas y ajuste `object-fit: contain`. Los enlaces de inicio conservan el nombre accesible «Veluna Dental, inicio»; sus imágenes decorativas usan `alt=""` cuando el enlace ya tiene etiqueta.

El favicon SVG y el ICO derivan del símbolo existente, sobre marfil para conservar contraste. El ICO ofrece 16, 24, 32, 48 y 64 px. El icono Apple Touch conserva su lienzo marfil de 180 × 180.

## Procedencia y licencias

Logo, símbolo y lettering vectorial originales creados con Codex para esta demo y ya presentes en el proyecto. Las variantes nuevas son derivaciones mecánicas autorizadas por el responsable; los PNG y las hojas de vista previa son rasterizaciones de esos SVG, no imágenes generadas por IA.

No incorporan tipografías, SVG ni imágenes de terceros. Las fuentes de la interfaz mantienen sus propias licencias, pero no son necesarias para abrir estos logos. No se asigna una licencia pública adicional a la marca ni se acredita exclusividad o registro marcario. Consultar [ASSET-LICENSES.md](../../ASSET-LICENSES.md).

## Indicaciones para futuros agentes

1. Partir de los SVG originales indicados arriba; no trazar de nuevo una captura o un PNG.
2. Conservar los trazados y el viewBox. Cualquier cambio de identidad requiere un encargo propio.
3. Utilizar estas rutas públicas, mantener proporciones y elegir la variante según el fondo.
4. Si cambia una exportación, verificar transparencia, dimensiones, color, copia al build y vista móvil/escritorio; actualizar esta guía y el registro de recursos.
5. Llevar al repositorio público únicamente los recursos finales y esta documentación. Los scripts de trabajo y las propuestas internas permanecen fuera.
6. Las hojas de marca no sustituyen la comprobación de las pantallas de la aplicación.
