---
title: An AI receptionist that books clinic appointments
order: 2
kind: Personal project, in progress
summary: Patients book, move and cancel appointments by chatting. The model handles the conversation, and ordinary code decides what is allowed to happen.
points:
  - The server saves each proposed action and runs it only after the patient confirms in a later message.
  - A database rule prevents double bookings. When 10 requests arrive at once for one slot, exactly one succeeds.
  - The same booking tools are available to other AI apps through an MCP server.
tech: [TypeScript, NestJS, Next.js, PostgreSQL, Groq, MCP, Stripe, Docker]
code: https://github.com/uthejkarnam/Receptionist
demo: https://receptionist-ai-sage.vercel.app/demo
caseStudy: true
---

## The problem

An LLM is good at understanding "can you move me to Thursday afternoon?" It is less reliable at dates, time zones and remembering to ask before it acts. A booking system can't afford mistakes in any of those, so the question was how much to leave to the model.

## Decisions that mattered

**The model proposes and the server decides.** When the model wants to book, move or cancel, the server saves that exact action and waits. It runs only when the patient replies in a later message, and it expires after 15 minutes. An earlier version left this to the prompt, and in testing it cancelled an appointment without asking.

**The model never converts times.** In testing, a request for 11:00 was once booked at 10:00 while the reply said 11:00. The tools now accept the clinic's local date and time, and the server converts them, including when the clocks change.

**The database has the final say.** PostgreSQL refuses two overlapping bookings for the same practitioner. An automated test sends 10 requests for one slot at the same moment and expects exactly one to succeed.

**Failures are honest.** If the model runs out of time after a booking has been saved, code writes the confirmation, so the patient isn't left guessing.

**Clinics can't see each other.** Staff pages take the clinic from the signed-in session, never from the request, and automated tests check it.

## What isn't finished

- **WhatsApp** support is written but not connected to a live number yet.
- **Reminders** aren't built.
- **The demo runs on a free AI plan.** If messages come too quickly, it asks you to try again in a minute.
- **Database changes** are still applied automatically. Moving to reviewed migrations is the next step before real use.
