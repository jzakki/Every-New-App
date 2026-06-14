---
title: Activity Due Date and Time
type: feat
date: 2026-06-14
---

# Activity Due Date and Time

## Summary

Add optional due date and time support to activities in the existing browser to-do app. Users will be able to set, edit, clear, display, and sort activities by due date and time while preserving the current three-column board behavior.

The product source docs describe a Python/TUI implementation, but this repository is a Next.js app deployed on Vercel. This plan adapts the same requirements to the existing client-side `Activity` model and localStorage persistence.

---

## Problem Frame

Users can currently organize activities into `Now`, `Next`, and `Feature`, but cannot prioritize within or across those columns by deadline. The feature should make upcoming deadlines visible and provide an ordering mode that places dated activities chronologically before unscheduled activities.

---

## Requirements

**Due date and time capture**

- R1. Users can set an optional due date and time when creating an activity.
- R2. Users can update the due date and time while editing an existing activity.
- R3. Users can clear an existing due date and time so the activity becomes unscheduled.
- R4. Creating or editing an activity without a due date and time remains valid.
- R5. Invalid browser date/time input must not be persisted as a due date and time.

**Due date and time display**

- R6. Activities with a due date and time display that value in a readable format.
- R7. Activities without a due date and time display consistently as unscheduled or omit the date badge in a way the user can understand.
- R8. Existing activities saved before this feature continue to load without data loss.

**Ordering behavior**

- R9. Users can sort activities by due date and time in ascending chronological order.
- R10. Dated activities appear before undated activities when due-date sorting is active.
- R11. Activities with the same due date and time are ordered consistently by creation time, then description if needed.
- R12. Users can return to the existing default ordering when due-date sorting is not active.

**Experience quality**

- R13. The create and edit forms provide an intuitive browser date/time input.
- R14. The board remains responsive across desktop and mobile without control overlap.
- R15. The implementation preserves current create, edit, delete, move, column count, and localStorage behavior.

---

## Key Technical Decisions

- **Store `dueDateTime` as an optional string:** Use the HTML `datetime-local` value shape (`YYYY-MM-DDTHH:mm`) in the `Activity` object and localStorage so browser input values can round-trip without timezone surprises.
- **Validate by parseability and non-empty string:** Treat blank as `undefined`, and only persist values that `Date.parse` can interpret after conversion to a local Date context.
- **Backward-compatible localStorage loading:** Extend `readStoredActivities` so old activities without `dueDateTime` remain valid and are normalized to the new optional field.
- **Board-level sort mode:** Add a simple sort control for default order versus due-date order; avoid per-column hidden sorting rules that make movement feel unpredictable.
- **Undated items sort last:** When due-date sorting is active, unscheduled activities appear after dated activities, preserving the spec's expectation that dated work is prioritized.
- **No backend or database migration:** The current app is client-only; a database-backed migration is outside this increment.

---

## Implementation Units

### U1. Extend activity model and persistence

- **Goal:** Add optional `dueDateTime` support to `Activity`, creation, editing, localStorage parsing, and serialization.
- **Files:** `src/app/page.tsx`
- **Patterns:** Follow the existing typed `Activity` model, `createActivity`, `readStoredActivities`, and state update functions.
- **Test Scenarios:** Existing localStorage activities without `dueDateTime` still load; new dated activities persist the date/time string; blank due date/time saves as unscheduled.
- **Verification:** `npm run lint`, `npm run build`, local content check.

### U2. Add create and edit due date/time controls

- **Goal:** Add browser-native date/time input for activity creation and editing, including a clear path for existing dates.
- **Files:** `src/app/page.tsx`
- **Patterns:** Reuse current form field styling and edit-mode controls.
- **Test Scenarios:** Creating an activity with a future due date saves and displays it; editing updates the due date; clearing the field removes the due date; blank descriptions are still rejected.
- **Verification:** Manual local browser check, `npm run lint`, `npm run build`.

### U3. Display due dates and sort controls

- **Goal:** Display due date/time on activity cards and add a board-level sort mode that orders dated items chronologically.
- **Files:** `src/app/page.tsx`
- **Patterns:** Add derived sorted lists before rendering each column rather than mutating stored activity order.
- **Test Scenarios:** Earlier due date appears before later due date; undated activities appear after dated activities; same due date falls back to creation order then description; default mode preserves creation order.
- **Verification:** Manual local browser check and rendered content check.

### U4. Responsive layout and copy polish

- **Goal:** Keep the UI readable after adding new inputs, badges, and sorting controls.
- **Files:** `src/app/page.tsx`, `src/app/globals.css` if necessary.
- **Patterns:** Preserve the existing compact board layout, 8px radii, and responsive stacking.
- **Test Scenarios:** Date/time controls fit in the create form on mobile; edit controls wrap cleanly; activity cards do not overlap move buttons or badges.
- **Verification:** Local HTTP check and self-review because `agent-browser` is not installed in this environment.

### U5. Vocabulary update

- **Goal:** Capture stable due date/time vocabulary for future feature work.
- **Files:** `CONCEPTS.md`
- **Patterns:** Follow the current glossary bullet format.
- **Test Scenarios:** Terms are product concepts, not implementation details.
- **Verification:** Markdown review.

---

## Scope Boundaries

### Included

- Optional due date and time on activities.
- Create, edit, clear, display, persist, and sort behavior.
- Backward-compatible loading of existing localStorage activities.
- Due-date sort ascending with undated activities last.

### Deferred for later

- Reminders, notifications, alarms, calendars, recurring activities, or overdue alerts.
- Server-side persistence, multi-device sync, and user accounts.
- Drag-and-drop sorting or manual rank ordering.
- Timezone selection beyond the browser's local date/time behavior.
- Automated browser tests.

### Outside this increment

- Python/TUI files described in the external source plan.
- Database migrations or backend API routes.

---

## Acceptance Examples

- AE1. Given a user creates `Pay rent` with a future due date and time, when the activity is saved, then the activity displays that due date and time.
- AE2. Given `Finish report` has an existing due date and time, when the user edits it to a later due date and time, then the activity displays the updated value.
- AE3. Given an activity has a due date and time, when the user clears the field during edit and saves, then the activity becomes unscheduled.
- AE4. Given activities with due dates of June 15 and June 16 plus one undated activity, when due-date sorting is active, then June 15 appears before June 16 and the undated activity appears last.
- AE5. Given two activities share the same due date and time, when due-date sorting is active, then they appear in a stable fallback order by creation time and description.
- AE6. Given an activity was saved before this feature existed, when the board loads, then the activity still appears in its original column without errors.

---

## Risks & Dependencies

- **Hydration and localStorage:** The app already reads localStorage in a client component; preserve the current working pattern and verify build/lint after any changes.
- **Datetime semantics:** `datetime-local` has no timezone. Store local values and avoid claiming cross-timezone scheduling behavior.
- **Sort expectations:** Sorting within columns is clearer than moving activities across columns; the board should keep activities in their assigned columns and sort each column's displayed items.
- **Existing dirty worktree:** Current uncommitted product docs, `.gitignore`, `.brain/`, and a deleted older plan are pre-existing changes. Implementation should avoid reverting or sweeping them into unrelated commits unless the user explicitly asks.

---

## Sources / Research

- `product/i-want-to-add-due-date-and-time-field-to-the-activities/frame.md`
- `product/i-want-to-add-due-date-and-time-field-to-the-activities/shaping.md`
- `product/i-want-to-add-due-date-and-time-field-to-the-activities/specs/spec.md`
- `product/i-want-to-add-due-date-and-time-field-to-the-activities/specs/plan.md`
- `product/i-want-to-add-due-date-and-time-field-to-the-activities/specs/tasks.md`
- `src/app/page.tsx`
- `CONCEPTS.md`
