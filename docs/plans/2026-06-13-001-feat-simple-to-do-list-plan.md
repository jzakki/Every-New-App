---
title: Simple To-Do List App
type: feat
date: 2026-06-13
---

# Simple To-Do List App

## Summary

Build a web-based to-do board with three columns: Now, Next, and Feature. Users can create, edit, delete, and move activities between columns, with activities persisting across browser sessions.

The source specs under `D:\project-delivery-assistant\product\simple-to-do-list` describe a Flask and SQLite implementation, but this repo is a Next.js app deployed on Vercel. This plan preserves the product behavior while implementing the first increment in the existing Next.js stack.

---

## Problem Frame

The current app presents a Super Agent Scrum cockpit. The requested new app is a simple activity organizer: a user needs a clear three-column board to manage activities by immediate priority, upcoming work, and future ideas.

---

## Requirements

**Activity management**

- R1. Users can create an activity with a non-blank plain-text description.
- R2. Users can edit an existing activity description.
- R3. Users can delete an existing activity.
- R4. Blank activity descriptions are rejected without creating or saving an empty activity.

**Column organization**

- R5. The app displays three distinct columns labeled `Now`, `Next`, and `Feature`.
- R6. Users can assign a newly created activity to one of the three columns.
- R7. Users can move an activity from any column to either of the other columns.
- R8. Moving an activity removes it from the prior column and displays it in the new column.

**Persistence and experience**

- R9. Activities and column assignments persist across browser sessions.
- R10. The empty state is clear when no activities exist.
- R11. The app is responsive and usable on desktop and mobile.

---

## Key Technical Decisions

- **Client-side board component:** Use a client component for local state, form handling, editing, deletion, movement, and localStorage persistence.
- **localStorage persistence:** Use browser localStorage for the first increment because the Vercel-linked repo has no backend or database yet, while the spec requires persistence across user sessions.
- **Single page replacement:** Implement the simple to-do list as the primary app surface in `src/app/page.tsx`, replacing the Super Agent cockpit on `main` per the user's request to build the new app.
- **No drag-and-drop dependency:** Use explicit move buttons/select controls instead of drag-and-drop so the feature remains accessible, dependency-free, and easy to verify.
- **Typed activity model:** Represent each activity with `id`, `description`, `column`, and `createdAt` fields to keep behavior predictable and future persistence migration straightforward.

---

## Implementation Units

### U1. To-do board state and persistence

- **Goal:** Add a client-side board model with activities, column definitions, localStorage load/save, and input validation.
- **Files:** `src/app/page.tsx`
- **Test Scenarios:** Initial empty state renders; non-blank activity creates an item in the selected column; blank activity is rejected; reload-ready localStorage serialization contains activities and columns.
- **Verification:** `npm run lint`, `npm run build`.

### U2. Activity CRUD interactions

- **Goal:** Implement create, edit, and delete controls for activities.
- **Files:** `src/app/page.tsx`
- **Test Scenarios:** A created activity appears in its selected column; editing changes the visible description; deleting removes the item; deleting the last activity leaves the column empty state.
- **Verification:** Manual local page check plus `npm run lint` and `npm run build`.

### U3. Column movement interactions

- **Goal:** Allow each activity to move to the other columns while preserving the activity description and identity.
- **Files:** `src/app/page.tsx`
- **Test Scenarios:** Moving from Next to Now removes the item from Next and shows it in Now; moving from Feature to Next removes it from Feature and shows it in Next.
- **Verification:** Manual local page check plus `npm run build`.

### U4. Responsive visual design

- **Goal:** Build a polished, usable three-column board with clear empty states and mobile stacking.
- **Files:** `src/app/page.tsx`, `src/app/globals.css`, `src/app/layout.tsx`
- **Test Scenarios:** Desktop shows three distinct columns; mobile stacks columns without horizontal overflow; labels and controls remain readable.
- **Verification:** Local HTTP check, self-review, `npm run build`.

### U5. Vocabulary capture

- **Goal:** Update project vocabulary with stable to-do board terms.
- **Files:** `CONCEPTS.md`
- **Test Scenarios:** Terms describe product concepts rather than implementation details.
- **Verification:** Markdown review.

---

## Scope Boundaries

### Included

- Single-user browser-based to-do list.
- Three columns: Now, Next, and Feature.
- Create, edit, delete, and move activity behavior.
- Persistence across browser sessions via localStorage.
- Responsive web UI.

### Deferred for later

- Server-side database persistence.
- User accounts or multi-device sync.
- Drag-and-drop movement.
- Automated tests with a browser test runner.
- Backend API routes.

### Outside this increment

- Flask application structure from the external plan.
- SQLAlchemy or SQLite integration inside this Next.js app.

---

## Acceptance Examples

- AE1. Given no activities exist, when the user creates `Buy groceries` in `Next`, then `Buy groceries` appears in the `Next` column.
- AE2. Given `Finish report` exists in `Now`, when the user edits it to `Complete final report`, then the visible item updates in `Now`.
- AE3. Given `Call client` exists in `Next`, when the user deletes it, then it is removed from `Next`.
- AE4. Given `Prepare presentation` exists in `Next`, when the user moves it to `Now`, then it appears in `Now` and not in `Next`.
- AE5. Given `Research new features` exists in `Feature`, when the user moves it to `Next`, then it appears in `Next` and not in `Feature`.

---

## Sources / Research

- `D:\project-delivery-assistant\product\simple-to-do-list\frame.md`
- `D:\project-delivery-assistant\product\simple-to-do-list\shaping.md`
- `D:\project-delivery-assistant\product\simple-to-do-list\specs\spec.md`
- `D:\project-delivery-assistant\product\simple-to-do-list\specs\plan.md`
- `D:\project-delivery-assistant\product\simple-to-do-list\specs\tasks.md`
