# Veluna Dental · From questions to a consultation

Veluna Dental is a fictional demo for people who want to explore dental care without knowing which treatment to look for. Visitors can browse services, prepare for a consultation, and simulate an appointment request. The work covered the user journey, interface, and demo rules.

[View demo](https://demo-veluna.fmejiadev.com/) · [View code](https://github.com/franciscomh58/veluna-dental-demo-pub)

![Landing page with services and appointment access](capturas/veluna-portada.webp)

## The challenge

People who want to care for their smile may not know treatment names. They need to understand their options and prepare questions without mistaking general information for clinical advice.

- Explain ten services without assuming prior knowledge.
- Let visitors explore several interests at once.
- Distinguish a fictional request from a real appointment.

The demo needed to show both the visitor journey and an administration view, without patient data or real bookings.

## The solution

The journey connects services, an interest-based guide, and an editable message draft. The calendar lets visitors choose a time, review fictional details, and record a local request.

![Guide with options to prepare for a consultation](capturas/veluna-orientador.webp)

The guide suggests topics for an assessment. If visitors report discomfort, it prioritizes professional evaluation; if they are unsure what to ask, it offers a general starting point. It does not diagnose conditions or choose a treatment.

Visitors can prepare and copy a contextual message from services, products, or guide results. The draft is neither saved nor sent. Simulated administration supports confirming, canceling, or extending appointments when time is available.

## Implementation decisions

I chose static pages with interaction enabled afterward to provide a readable starting point. A local calendar demonstrates the journey without infrastructure for real bookings.

- I separated content and rules to simplify changes without duplicating logic.
- I split loading by route to reduce the initial code.
- I validated local records and handled read and write errors.
- I kept tests for guidance, availability, and storage rules.

Requests are shared across tabs on the same origin, but not across devices. Simultaneous writes are not transactional. Stating this limitation avoids implying that the demo provides the guarantees of a production system.

## Experience and accessibility

I prioritized clear labels, visible focus, and focus changes between steps. The layout adapts to mobile screens and respects reduced motion preferences.

![Mobile service card with question and draft access](capturas/veluna-servicio-movil.webp "phone")

Local reviews checked keyboard journeys and mobile and desktop layouts. The carousel is controlled manually, and its scenes remain accessible through keyboard navigation even without JavaScript.

These checks apply to reviewed local versions; they are not an accessibility certification. A small layout shift remains when the carousel controls appear.

## Outcome and limitations

The demo connects exploration, consultation preparation, and fictional request management. The reviewed version has four prerendered routes and eleven verified tests of its rules.

- No clinical care, diagnoses, purchases, or real appointments.
- Fictional local data; administrative access without real authentication.
- No user measurements or claimed business outcomes.
- Local checks do not confirm the latest hosted changes.

The screenshots come from the local review on November 15, 2026, adapted to the portfolio format without recreating the interface. The clinic images are illustrative and do not depict real patients, professionals, or treatment outcomes.
