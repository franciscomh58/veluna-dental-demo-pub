# Veluna Dental · Exploring options and preparing for a consultation

[Español](caso-de-estudio.md) · English

Veluna Dental is a fictional portfolio project that brings together dental services, an informational guide, and a demo appointment calendar. It aims to help visitors move from an initial concern to a better-prepared consultation, without offering clinical recommendations or presenting a simulation as real care.

[View demo](https://demo-veluna.fmejiadev.com/)

![Veluna Dental landing page introducing its approach to care and access to the appointment calendar.](capturas/veluna-portada.webp)

## The challenge

Someone may want to take care of their smile without knowing which treatment to look for. A catalog organized solely around technical names assumes they already know the answer. The challenge was to present ten services in clear language and let visitors explore several options based on their interests.

The experience also needed to show how someone could request an assessment and how appointments could be managed, while making it clear that the clinic is fictional. The journey had to work without external services, patient data, or real bookings.

## The solution

The landing page introduces an approachable identity and leads to services grouped into care and health, aesthetics and alignment, and function and protection. Each service card combines an illustrative image, an explanation, and a question to bring to a consultation. Four product categories complement the everyday care content, without online sales.

The guide lets visitors select one or more interests and suggests topics to discuss during an assessment. If they report discomfort, it prioritizes professional evaluation; if they are unsure what to ask about, it offers a general starting point. It does not diagnose conditions or choose a treatment for them.

From the services, products, or guide results, visitors can prepare a message that retains the context of their selection. The draft can be edited and copied. The application neither saves nor sends it.

The appointment calendar adds a two-step flow: choose a time and enter fictional details, then review the request before recording it. The simulated administration view lets users confirm, cancel, or extend appointments when time is available. Both views share local data within the same browser.

![Guide results about tooth color, showing options and an action to prepare for a consultation.](capturas/veluna-orientador.webp)

## Implementation decisions

The project uses Angular, TypeScript, and CSS. Its four pages are generated as static HTML and load their code by route; Angular then enables interaction. Service and product content is kept separate from components, and the guide and availability rules have automated tests.

The appointment calendar uses local storage with record validation and read/write error handling. This makes it possible to demonstrate the journey without an API or database, with an explicit limitation: requests do not sync across devices, and simultaneous writes from multiple tabs are not transactional.

Illustrative images are served as WebP, branding and icons as SVG, and fonts from local files. Carousel images offer size variants so the browser can choose one for the screen. The plum, coral, and ivory palette connects the identity with an editorial presentation of the content.

## Experience and accessibility

The interface includes labels associated with form fields, error messages, visible focus indicators, and focus changes between steps. Frequently asked questions use native disclosure elements. Motion respects the preference for reduced animation, and the carousel is controlled manually.

Local reviews checked keyboard navigation and mobile and desktop layouts. During the carousel improvement, checks confirmed that its height stays stable when it activates and that all three scenes can be explored horizontally with the keyboard when JavaScript is disabled. A small layout shift remains when the controls appear.

These checks describe specific behavior in the reviewed versions; they are not an accessibility certification or performance measurements with real users.

![Dental assessment service card in a mobile viewport, with an explanation, a question, and access to the message draft.](capturas/veluna-servicio-movil.webp)

## Outcome and limitations

The result is a navigable demo connecting exploration, preparation for a consultation, and management of fictional requests. It demonstrates both the visitor journey and an administration view without claiming clinical outcomes, conversion improvements, or business impact.

Veluna Dental is fictional. Its images do not represent real patients, professionals, facilities, or treatment outcomes. The guide is informational; it does not diagnose conditions or assess emergencies. There are no purchases, real appointments, form submissions, or scheduled emails or reminders. Administrative access is simulated and does not protect information: only invented data should be used.

The local version uses Angular 22, with verified builds and tests. The screenshots show the local version reviewed on November 15, 2026: the landing page, guide results, appointment form, and a service card on mobile. This limited review does not verify the entire administration flow or confirm that the latest changes have been published to the linked demo.

![Demo appointment calendar with example time slots and a form for fictional details.](capturas/veluna-agenda.webp)

[Back to the project](../../README.md)
