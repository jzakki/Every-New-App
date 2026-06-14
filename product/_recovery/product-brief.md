---
brain: true
kind: recovery-product-brief
---

# Recovered Product Brief

This brief is recovered from plan documents. Treat it as intended product behavior until it is checked against the running app and code.

## Simple To-Do List App

Source: `docs/plans/2026-06-13-001-feat-simple-to-do-list-plan.md`

### Summary

Build a web-based to-do board with three columns: Now, Next, and Feature. Users can create, edit, delete, and move activities between columns, with activities persisting across browser sessions.

The source specs under `D:\project-delivery-assistant\product\simple-to-do-list` describe a Flask and SQLite implementation, but this repo is a Next.js app deployed on Vercel. This plan preserves the product behavior while implementing the first increment in the existing Next.js stack.

### Problem Frame

The current app presents a Super Agent Scrum cockpit. The requested new app is a simple activity organizer: a user needs a clear three-column board to manage activities by immediate priority, upcoming work, and future ideas.

### Requirements

- R1. Users can create an activity with a non-blank plain-text description.
- R2. Users can edit an existing activity description.
- R3. Users can delete an existing activity.
- R4. Blank activity descriptions are rejected without creating or saving an empty activity.
- R5. The app displays three distinct columns labeled `Now`, `Next`, and `Feature`.
- R6. Users can assign a newly created activity to one of the three columns.
- R7. Users can move an activity from any column to either of the other columns.
- R8. Moving an activity removes it from the prior column and displays it in the new column.

### Acceptance Examples

- AE1. Given no activities exist, when the user creates `Buy groceries` in `Next`, then `Buy groceries` appears in the `Next` column.
- AE2. Given `Finish report` exists in `Now`, when the user edits it to `Complete final report`, then the visible item updates in `Now`.
- AE3. Given `Call client` exists in `Next`, when the user deletes it, then it is removed from `Next`.
- AE4. Given `Prepare presentation` exists in `Next`, when the user moves it to `Now`, then it appears in `Now` and not in `Next`.
- AE5. Given `Research new features` exists in `Feature`, when the user moves it to `Next`, then it appears in `Next` and not in `Feature`.

## Confirmation Needed

- Does this recovered plan still match the running product?
- Which parts are shipped, partially shipped, or obsolete?
- Which statements should be promoted into canonical `frame.md` or `shaping.md`?
