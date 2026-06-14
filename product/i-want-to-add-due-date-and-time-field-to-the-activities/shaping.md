---
brain: true
feature: i-want-to-add-due-date-and-time-field-to-the-activities
kind: shaping
updated: '2026-06-14T13:26:54Z'
---

# i-want-to-add-due-date-and-time-field-to-the-activities — Shaping

## Requirements (R)

| ID | Requirement | Status |
|----|-------------|--------|
| R0 | Users must be able to order activities by due date and time. | Core goal |
| R1 | Users must be able to set a due date and time for activities. | Must-have |

## Shapes (S)

## A: Direct Field Addition and UI Sorting

| Part | Mechanism | Flag |
|------|-----------|:----:|
| A1 | Add a `due_date_time` field to the activity data model. |  |
| A2 | Implement a date and time picker in the activity creation/editing UI for users to set `due_date_time`. |  |
| A3 | Update the activity list UI to display the `due_date_time` and enable sorting functionality based on this field. |  |

## Fit Check

| Req | Requirement | Status | A |
|-----|-------------|--------|--- |
| R0 | Users must be able to order activities by due date and time. | Core goal | ✅ |
| R1 | Users must be able to set a due date and time for activities. | Must-have | ✅ |

**Selected shape**: A