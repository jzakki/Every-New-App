# Tasks: Add Due Date and Time to Activities

**Input**: Design documents from `/specs/i-want-to-add-due-date-and-time-field-to-the-activities/`

**Prerequisites**: plan.md, spec.md

**Organization**: Tasks grouped by user story.

## Format: `[ID] [P?] [Story] Description`

-   **[P]**: Can run in parallel (different files, no dependencies)
-   **[Story]**: User story label (US1, US2, US3)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the foundational data model changes required for the new `due_date_time` field, including its representation and basic serialization.

-   [ ] T001 Modify `src/brain/models/activity.py` to add an optional `due_date_time: Optional[datetime]` field with a default of `None`.
-   [ ] T002 Modify `src/brain/models/activity.py` to update the `to_dict` method to serialize `due_date_time` to an ISO 8601 string, or `None` if not set.
-   [ ] T003 Modify `src/brain/models/activity.py` to update the `from_dict` class method to deserialize an ISO 8601 string back to a `datetime` object for `due_date_time`, or `None`.
-   [ ] T004 [P] Create or modify `tests/brain/models/test_activity.py` to add tests for `due_date_time` field presence, `None` handling, and correct ISO 8601 serialization/deserialization.

**Checkpoint**: `Activity` model can hold, serialize, and deserialize `due_date_time` correctly.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Update the data persistence layer to correctly save and load `Activity` objects that include the new `due_date_time` field.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

-   [ ] T005 Modify `src/brain/data_manager.py` to update the activity saving mechanism to handle the new `due_date_time` field during persistence.
-   [ ] T006 Modify `src/brain/data_manager.py` to update the activity loading mechanism to correctly load `due_date_time` from persisted data.
-   [ ] T007 [P] Create or modify `tests/brain/test_data_manager.py` to add tests ensuring `due_date_time` is correctly persisted and retrieved by the data manager.

**Checkpoint**: `Activity` objects with `due_date_time` can be saved to and loaded from storage without data loss or corruption.

---

## Phase 3: User Story 1 — Set a Due Date and Time for an Activity (Priority: P1) 🎯 MVP

**Goal**: Enable users to set, update, and clear a due date and time for an activity via the TUI form.

**Independent Test**: Create a new activity and assign it a future due date and time. Then, edit an existing activity to update its due date and time. Verify that the specified date and time are correctly saved and displayed for both activities.

### Implementation for User Story 1

-   [ ] T008 [US1] Create `src/brain/ui/components/date_time_picker.py` to implement a reusable TUI widget for selecting date and time.
-   [ ] T009 [P] [US1] Create `tests/brain/ui/components/test_date_time_picker.py` to add unit tests for the `date_time_picker` component's functionality, including input validation and value retrieval.
-   [ ] T010 [US1] Modify `src/brain/ui/activity_form.py` to integrate the new `date_time_picker` component for setting `due_date_time` during activity creation/editing.
-   [ ] T011 [US1] Modify `src/brain/ui/activity_form.py` to add