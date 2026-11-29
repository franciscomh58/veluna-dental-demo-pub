# Recursos de Veluna Dental

## Identidad de marca preparada e integrada — 2026-11-29

La [guía de marca](docs/marca/README.md) documenta las seis variantes finales de `web/public/logos/veluna/`: principal, clara y monocromática del logo y del símbolo, cada una en SVG y PNG transparente. Los logos conservan viewBox 440×120 y se exportan a 1760×480; los símbolos, viewBox 120×120 y PNG 1024×1024.

Proceden de los SVG originales A01/A02 existentes, con lettering en trazados. Principal, claro y símbolo principal conservan el original; las otras variantes sólo cambian ciruela por marfil o coral por ciruela. Sin fuentes, imágenes externas, nueva generación por IA ni licencia adicional. No se atribuye exclusividad o registro de marca.

**Integrado en aplicación:** SVG principal en cabeceras; SVG claro en orientador y pie sobre ciruela; símbolo existente como fuente del favicon SVG/ICO y Apple Touch. **Preparado para otros usos:** seis PNG, versiones monocromáticas y símbolos claro/monocromático. Su inclusión no implica que la aplicación los cargue. Las dos hojas PNG de la guía son vistas previas rasterizadas con fondo, no los archivos transparentes de distribución.

Favicon ICO regenerado a 16/24/32/48/64 px y Apple Touch 180×180 sobre marfil. Transparencia y geometría verificadas, recursos copiados al build y vista local 390/1366 comprobada sin desbordamientos. Once pruebas y compilación de cuatro rutas correctas. Sin push ni despliegue.



Registro de los recursos incluidos en esta base pública. Las fotografías fueron generadas con la herramienta ImageGen de OpenAI para una demo ficticia, sin referencias externas. No representan pacientes, profesionales, instalaciones ni resultados reales. Los PNG maestros y los materiales de generación no se incluyen.

## Fotografías ilustrativas

Las variantes WebP son exportaciones mecánicas de las imágenes generadas. Las familias incluidas son: sonrisa de portada (`hero-smile`), conversación (`consultation`), espacio (`space`), cuatro productos, cuatro escenas de servicios y seis escenas editoriales en `stock/`.

Las escenas editoriales se generaron a 1536 × 1024 y se exportaron a 960 y 1440 px de ancho. `detalles-que-conectan` se conserva como reserva, sin uso actual en FAQ. Las cuatro escenas de servicios son WebP de 960 × 640. La imagen nativa de portada tiene 1122 × 1402 px: su variante de 1600 px es una ampliación y no aporta detalle adicional; la variante móvil utiliza un recorte 4:3.

El nombre `stock/` es una carpeta del proyecto: estas imágenes también son generadas. Incluir un recurso de reserva no supone integrarlo en la interfaz ni declarar una aprobación visual individual.

## Marca e iconos

Los SVG de `web/public/brand/`, `web/public/icons/` y el favicon son dibujos vectoriales originales creados con Codex para la demo; no incorporan SVG externos. El lettering de marca es vectorial y no usa una fuente externa. El favicon ICO y el icono Apple Touch son rasterizaciones de la marca original. La imagen Open Graph es una composición HTML original con la marca clara y las fuentes DM Sans y DM Serif Display (SIL OFL 1.1), sin fotografía externa.

Algunos iconos y el símbolo separado se conservan como recursos de reserva. Su inclusión no cambia los usos de la aplicación ni acredita exclusividad o registro de marca.

## Fuentes locales

Archivos oficiales de Google Fonts, sin modificaciones, distribuidos bajo SIL Open Font License 1.1. Se incluyen las licencias completas y los avisos de copyright:

- DM Sans, subconjunto latino variable, distribución v17. Copyright DM Sans Project Authors. [Fuente oficial](https://github.com/google/fonts/tree/main/ofl/dmsans), [archivo distribuido](https://fonts.gstatic.com/s/dmsans/v17/rP2Hp2ywxg089UriCZOIHQ.woff2) y [licencia incluida](web/public/licenses/dm-sans-OFL.txt).
- DM Serif Display, subconjunto latino regular, distribución v17. Copyright Adobe 2014–2018 y Google LLC 2019; nombre reservado Source. [Fuente oficial](https://github.com/google/fonts/tree/main/ofl/dmserifdisplay), [archivo distribuido](https://fonts.gstatic.com/s/dmserifdisplay/v17/-nFnOHM81r4j6k0gjAW3mujVU2B2G_Bx0g.woff2) y [licencia incluida](web/public/licenses/dm-serif-display-OFL.txt).

## Capturas de portafolio

Tres capturas WebP de 1600×1000, calidad 80, adaptadas mecánicamente de la revisión local en Edge del 15 de noviembre de 2026. Fondo marfil real del CSS, proporciones conservadas y contenido fuera de los 150 px inferiores reservados al pie. La ficha móvil deriva de un recorte de 318×719. No se reconstruyó la interfaz ni se generaron imágenes nuevas; no contienen datos de personas reales. Los originales de trabajo quedan fuera de este paquete. La adaptación no añade licencias ni implica una nueva revisión de hosting.

## Inventario de archivos

Los SHA-256 identifican los archivos de esta entrega. Se incluyen recursos usados y reservas existentes; no se generan ni integran imágenes nuevas en esta preparación.

| Archivo | SHA-256 |
|---|---|
| [docs/marca/simbolo-tamanos.png](docs/marca/simbolo-tamanos.png) | 8f0490620c6453f6d01f07fb9bcf38caac5ef9f4db27471b812ebc88db6aa347 |
| [docs/marca/variantes.png](docs/marca/variantes.png) | fc67afcb8202e35c77a789794f80b4bb81f9b0196c61851479fed85bf91accfe |
| [docs/portafolio/capturas/veluna-orientador.webp](docs/portafolio/capturas/veluna-orientador.webp) | 926c7ce16672c0d1baedf410d8bdb5372d609bc34d45ebbaf6e5dba84604e8ca |
| [docs/portafolio/capturas/veluna-portada.webp](docs/portafolio/capturas/veluna-portada.webp) | 67284fe16478a65fcdff9c2e89ca39f35eed691f64afac122dca7542c573850c |
| [docs/portafolio/capturas/veluna-servicio-movil.webp](docs/portafolio/capturas/veluna-servicio-movil.webp) | 3b00b5207d79d2c608f6b19da9a9741f8a42b1da06d328005d71f5b586c2553b |
| [web/public/apple-touch-icon.png](web/public/apple-touch-icon.png) | 52737455c2bd6722310750cf5fba37777a45e9a58fa6eecc54d8ac9afebd13c9 |
| [web/public/brand/arc.svg](web/public/brand/arc.svg) | 3646559152b2af34ba2e7aae4fa1db6273394ef7e66abced2f042e63c6e345ce |
| [web/public/brand/veluna-symbol.svg](web/public/brand/veluna-symbol.svg) | 6d8412f79841d862f5854e26538153223c468fc46c1bef792931d1c0fb9fa4b4 |
| [web/public/brand/veluna-wordmark-dark.svg](web/public/brand/veluna-wordmark-dark.svg) | 6b42a92c7a70f96bf0c7eb90fc3f43348a923d1217201a4de14d532b5a45fe6a |
| [web/public/brand/veluna-wordmark-light.svg](web/public/brand/veluna-wordmark-light.svg) | 2c470bd679c6ebc70fd0ad7b5529b3faa9d16c5abf50b0eff0fbf33d039da421 |
| [web/public/favicon.ico](web/public/favicon.ico) | 7b2038b57cd966a59b295131342932b96abae5052ef1e030d2e3efa549e6ea50 |
| [web/public/favicon.svg](web/public/favicon.svg) | 41f067c5fdaf4d10c59f73d576b44026d63d43a6ded539515664fb02033a5340 |
| [web/public/fonts/dm-sans-latin-variable.woff2](web/public/fonts/dm-sans-latin-variable.woff2) | ca72d2bcea8f4daa783dbdfa2d9b46068c3ce38168e05918fb867aa453b4f890 |
| [web/public/fonts/dm-serif-display-latin-regular.woff2](web/public/fonts/dm-serif-display-latin-regular.woff2) | fdf61e20fd2c0108e0ea28da4daca0035205b4b7fc031a3974b865b704de160a |
| [web/public/icons/aesthetics.svg](web/public/icons/aesthetics.svg) | 3e363d2b95b06aa0cf6c66fcd4484e79946755dca25313481a710fab7824edcf |
| [web/public/icons/arrow-down.svg](web/public/icons/arrow-down.svg) | 35a06f8ee5dcb7200d78f2b3e238489765c8c0d88e2fdc2e04956942e8153938 |
| [web/public/icons/arrow-left.svg](web/public/icons/arrow-left.svg) | 0c4ea40896c7efa8e81a53fbff0cbc66aa610e16ef06ce169c558584eb5bb486 |
| [web/public/icons/arrow-right.svg](web/public/icons/arrow-right.svg) | cc75cb3d49ff889a6084e60f24e36d4838f123a9e0476312081ef53c587ea48d |
| [web/public/icons/arrow-up-right.svg](web/public/icons/arrow-up-right.svg) | a0b21cc4d7b42a2a89c01a8b7d2c27fc22a593c1e097eed852f248a9b406bd6f |
| [web/public/icons/care.svg](web/public/icons/care.svg) | bcb40a710b1109dba0b84dc771f1d8a6f2c4f77c6c68e449dcc90a3ad3878c05 |
| [web/public/icons/check.svg](web/public/icons/check.svg) | 74167dc456c1cfc79396121bb69646f6119ad4c9c0a6e5d2ad905e8206df0f87 |
| [web/public/icons/chevron-down.svg](web/public/icons/chevron-down.svg) | da60ff8e90afc580bf37e6f56db25919a661df6749a568f781fed364b68f2e8c |
| [web/public/icons/close.svg](web/public/icons/close.svg) | fd60bc5fab23a0096b6dc40f230eed71257c55b2f68594e254e64a036e75fe64 |
| [web/public/icons/function.svg](web/public/icons/function.svg) | c6d19888f1d80e06b74c94e5183f10110cc30bf6ca413dae6bd6a27fc06f5684 |
| [web/public/icons/info.svg](web/public/icons/info.svg) | 53ebcfc2d993fc5c3b6608d5d6f87a63ddf106a74bc5a2a044dd7b37b4c69f6f |
| [web/public/icons/menu.svg](web/public/icons/menu.svg) | 7106ef0a2b197d998807024b91b44f54b7b214fb6c831cffab14ed62b44b0eb1 |
| [web/public/icons/message.svg](web/public/icons/message.svg) | 338e5e9810617b9ea2480aedda38f25c95668ed3f1c0959cdacd89642660dd3e |
| [web/public/icons/plus.svg](web/public/icons/plus.svg) | eb18d6f9066334efc7dffc983cf2eef348bc857bf466821da6ff0b55cfaf4cb1 |
| [web/public/icons/restart.svg](web/public/icons/restart.svg) | 18d43149db595f5ae90d4263b7c2b14e4b678b0349d84f87e22643c345973e19 |
| [web/public/images/consultation-1200.webp](web/public/images/consultation-1200.webp) | 84e264c6cea82de0c9e7e431ad2c450ae2473d59584d238b503e7cc7df84da19 |
| [web/public/images/consultation-640.webp](web/public/images/consultation-640.webp) | 747f083ad24e5c27ab0ae76e1ffddc4a275cc76018254227cc607cca59389dd3 |
| [web/public/images/hero-smile-1600.webp](web/public/images/hero-smile-1600.webp) | 610bac3d4a04052476811ec94952dd626320dd793112b4d1ce39abcbd991d5e6 |
| [web/public/images/hero-smile-640.webp](web/public/images/hero-smile-640.webp) | 42c8722f5df8615241ff097d710f866cc5b194a1c0fa9aa5c6b81924ffea0e75 |
| [web/public/images/hero-smile-960.webp](web/public/images/hero-smile-960.webp) | d25457ccdbaf25a6c39e3fa6fd768a03b3866b68dc12ad58325cdf6d5e9a38c9 |
| [web/public/images/hero-smile-mobile-640.webp](web/public/images/hero-smile-mobile-640.webp) | 1b8fb795927b7dc62a5d70224ac029607ea6144b62b44fa0928d20ab675def0b |
| [web/public/images/products/cepillo.webp](web/public/images/products/cepillo.webp) | 1ead19762cb11b5fdb7b2758d74cdd0fed7c45286dc62381501c0d1a034b307c |
| [web/public/images/products/interdental.webp](web/public/images/products/interdental.webp) | 6eabd15e1bd30ed71e5db7a439ecb86e1245a6d68578e2ee0820f0f3aa3fd017 |
| [web/public/images/products/ortodoncia-higiene.webp](web/public/images/products/ortodoncia-higiene.webp) | c23e012c3a05424f65e09e66fb15f1182d30a2c1330db1744e35bd47aff4a902 |
| [web/public/images/products/pasta.webp](web/public/images/products/pasta.webp) | c550e2ff75794b9f5cf263bab70b64228f4966d2d55a7652eeab2319f354d5ea |
| [web/public/images/services/encias-960.webp](web/public/images/services/encias-960.webp) | b4367678c337e14ebff1e7d5488a6f1f5124f6a5180ac6b6573f3874a8aa6fed |
| [web/public/images/services/endodoncia-960.webp](web/public/images/services/endodoncia-960.webp) | 9dea5d3c612d9d926613a29931e0ab7a7fdc9353e908bafab8ff11fa1f4e74dc |
| [web/public/images/services/rehabilitacion-960.webp](web/public/images/services/rehabilitacion-960.webp) | b7041503e49c37dddc5c48584ef1e1dcc80eba47d07c80ada6eca30bd857115b |
| [web/public/images/services/restauraciones-960.webp](web/public/images/services/restauraciones-960.webp) | 11363c374854184cd749b939f20996ea331011865bc3d6f32301f93e51ac3d95 |
| [web/public/images/space.webp](web/public/images/space.webp) | 22525e1596b5021f3482fb06618956ac3c769d9b7a80e0e1dd62a940d2988883 |
| [web/public/images/stock/caminos-para-tu-sonrisa-1440.webp](web/public/images/stock/caminos-para-tu-sonrisa-1440.webp) | 5a9e50bc6eb2f040470c65bef2ba0e94bb4675d8f4c78b3e62e00e676e683a36 |
| [web/public/images/stock/caminos-para-tu-sonrisa-960.webp](web/public/images/stock/caminos-para-tu-sonrisa-960.webp) | c9371674ec10b92d35dfd9481a4767b3b48cb432bfad8a93af726bc820bd4ec1 |
| [web/public/images/stock/cuidado-con-calma-1440.webp](web/public/images/stock/cuidado-con-calma-1440.webp) | ffc75454457cc8313fea670586cb8543b69bed4e2977f2296a45a97b3d815fb6 |
| [web/public/images/stock/cuidado-con-calma-960.webp](web/public/images/stock/cuidado-con-calma-960.webp) | 4cbecf53d7d1c98a8c1ebfa9299fd7d98e0bca705e5b7625800e74c874efa69b |
| [web/public/images/stock/detalles-que-conectan-1440.webp](web/public/images/stock/detalles-que-conectan-1440.webp) | 94ea2e03552114f3a9b82e3a139c6f9f702e72181143697400c28867eb77d9cf |
| [web/public/images/stock/detalles-que-conectan-960.webp](web/public/images/stock/detalles-que-conectan-960.webp) | 276d0eff1c3dbdf4d37d8fe61462e5443770690a501ae604b777863e515870b0 |
| [web/public/images/stock/habitos-cotidianos-1440.webp](web/public/images/stock/habitos-cotidianos-1440.webp) | 2756b8277ce766f9cfde0f99bef4e6d865cc3f2896423e846f02d0e06a4758c4 |
| [web/public/images/stock/habitos-cotidianos-960.webp](web/public/images/stock/habitos-cotidianos-960.webp) | a00ce52ad14a553696c5dc0f91f2517933c1ec433ca7a08c93d3f43cc3c5050c |
| [web/public/images/stock/preparar-tu-visita-1440.webp](web/public/images/stock/preparar-tu-visita-1440.webp) | f644de5058cbd0b6756a68e4a48ef38115a8c4793f41e3c113d9ff4588f49326 |
| [web/public/images/stock/preparar-tu-visita-960.webp](web/public/images/stock/preparar-tu-visita-960.webp) | 818dad9ea25765dc6795486b8741a5165e7a3d1a3f45898f542e61ee10a5c993 |
| [web/public/images/stock/sonrisas-con-personalidad-1440.webp](web/public/images/stock/sonrisas-con-personalidad-1440.webp) | dab68c352209040778994f00e37fe87b2d298f648c9de1b95cdafb306fc48152 |
| [web/public/images/stock/sonrisas-con-personalidad-960.webp](web/public/images/stock/sonrisas-con-personalidad-960.webp) | b317d60f8c2e2a511d2586b2078bc51e5507dd6eb01560a35882ffb4f8c1f500 |
| [web/public/licenses/dm-sans-OFL.txt](web/public/licenses/dm-sans-OFL.txt) | 2af94f4fb533be8fa23282eb33e08ca311ddf47c2f32777e2040b282deeec65c |
| [web/public/licenses/dm-serif-display-OFL.txt](web/public/licenses/dm-serif-display-OFL.txt) | aa49c876a28d8c0b0a3027d6c25b9c607eee8c0fb96165011d42a6ace1408fe1 |
| [web/public/logos/veluna/veluna-claro.png](web/public/logos/veluna/veluna-claro.png) | d87afc356ea23f28b150c04d9a63cd33945ca64c47b6037bc95c7c11dfecf9ff |
| [web/public/logos/veluna/veluna-claro.svg](web/public/logos/veluna/veluna-claro.svg) | 28e872f2a55925f27ed0887f3e935e449c8f1beb837c929f7622439bd02cf0f7 |
| [web/public/logos/veluna/veluna-monocromo.png](web/public/logos/veluna/veluna-monocromo.png) | 534b62411959b5e84ce5843cd834473853b483738ed4ee362be254ee87d5d7fa |
| [web/public/logos/veluna/veluna-monocromo.svg](web/public/logos/veluna/veluna-monocromo.svg) | cd911009518b7ed7d4725d34392016d0e8797a1ae2d97bb19943080b63cfcb31 |
| [web/public/logos/veluna/veluna-principal.png](web/public/logos/veluna/veluna-principal.png) | 5eac3843ec7e2cbf048fc1115b66688c70add26491058d2eee66c0e1ab19c153 |
| [web/public/logos/veluna/veluna-principal.svg](web/public/logos/veluna/veluna-principal.svg) | 6b42a92c7a70f96bf0c7eb90fc3f43348a923d1217201a4de14d532b5a45fe6a |
| [web/public/logos/veluna/veluna-simbolo-claro.png](web/public/logos/veluna/veluna-simbolo-claro.png) | 51307c575aa846237276cfb54838e9d567c86c1bd29576e92f961e5d59e45fc1 |
| [web/public/logos/veluna/veluna-simbolo-claro.svg](web/public/logos/veluna/veluna-simbolo-claro.svg) | a7accb61ffdaeb4a8a35a4a64841fac2463e2a24bb253db7175119abe9845919 |
| [web/public/logos/veluna/veluna-simbolo-monocromo.png](web/public/logos/veluna/veluna-simbolo-monocromo.png) | f654984d970f98a687880b3b4247f1a2367e77c316cefe730f1db877fe6a73f0 |
| [web/public/logos/veluna/veluna-simbolo-monocromo.svg](web/public/logos/veluna/veluna-simbolo-monocromo.svg) | 06ae3c0b7ec5c8cada7611d59b9dd5269b733165725c8ebe2d131ffaca34b860 |
| [web/public/logos/veluna/veluna-simbolo-principal.png](web/public/logos/veluna/veluna-simbolo-principal.png) | de650fa90329bbe6a41bfb7dc2d00ca21720e69e227bd58b61e34d1926e603df |
| [web/public/logos/veluna/veluna-simbolo-principal.svg](web/public/logos/veluna/veluna-simbolo-principal.svg) | 6d8412f79841d862f5854e26538153223c468fc46c1bef792931d1c0fb9fa4b4 |
| [web/public/og/veluna-dental-demo.jpg](web/public/og/veluna-dental-demo.jpg) | ba9e50e729a67b9792b9c138fd1e2c4dbbe587195396512228993674e52bef56 |

No se declara una licencia general de código ni una licencia pública adicional para los recursos originales. Las licencias tipográficas conservan sus propios términos.

## Botón externo de apoyo

El pie de página utiliza el botón de Buy Me a Coffee indicado por el responsable: https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png, con destino https://www.buymeacoffee.com/fmejiadev. Es un recurso de terceros cargado desde su CDN, no una imagen generada o redistribuida localmente. Su disponibilidad depende del proveedor externo; no se le asigna una licencia nueva.

