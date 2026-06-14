# Implementation Plan: Add Due Date and Time to Activities

**Branch**: `i-want-to-add-due-date-and-time-field-to-the-activities` | **Date**: 2024-06-14 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from spec.md

## Summary

The primary requirement is to enable users to sort activities by their due date and time, enhancing task prioritization. This will be achieved by extending the existing `Activity` data model with a new `due_date_time` field, implementing an interactive date and time picker in the TUI for users to set this field, and enhancing the activity list display and logic to allow sorting by this new attribute.

## Technical Context

**Language/Version**: Python 3.9+
**Primary Dependencies**: `datetime` (built-in for date/time objects), potentially `textual` (for TUI components).
**Storage**: File-based storage (e.g., JSON) for activity data, where `due_date_time` will be stored as an ISO 8601 string.
**Testing**: `pytest` for unit and integration tests.
**Target Platform**: Command-Line Interface (CLI) with Text-based User Interface (TUI) components.
**Project Type**: TUI application.
**Performance Goals**: Activity list sorting should be near-instantaneous for typical loads (hundreds of activities). UI responsiveness for date/time picking should be immediate.
**Constraints**: Must integrate seamlessly with the existing `brain` activity management system. The `due_date_time` field must be optional.
**Scale/Scope**: Approximately 200-300 lines of new/modified code across data model, data manager, UI components, and command logic. Will involve modifying existing files and adding new UI component files.

## Constitution Check

| # | Principle                     | Status | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|---|-------------------------------|--------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| I | Repo as Source of Truth       | ✅ PASS | Activity data, including the new `due_date_time` field, will be stored in version-controlled files (e.g., JSON), ensuring the repository accurately reflects the system's state at all times.                                                                                                                                                                                                                                                                                                                                                                                   |
| II | All Writes Through the Hooked Path | ✅ PASS | All modifications to activity data (creation, updates to `due_date_time`, deletion) will be handled by defined functions/methods within `data_manager.py` or similar data access layer, ensuring data integrity, validation, and consistent application of business rules before data is persisted.                                                                                                                                                                                                                                                         |
| III | Human-Approved Mutations      | ✅ PASS | Users explicitly set or update the `due_date_time` through an interactive TUI date/time picker. This direct user interaction ensures that all changes to the activity's due date are deliberate and human-approved.                                                                                                                                                                                                                                                                                                                                                        |
| IV | Vertical Slices               | ✅ PASS | This feature is designed as a vertical slice, addressing all layers from the data model (`Activity` field extension), through the data management layer (`data_manager` updates), to the UI components (date/time picker, list display, sorting controls) and their associated command logic. It delivers a complete, self-contained piece of functionality.                                                                                                                                                                                                           |
| V | Dual-Consumer Outputs         | ✅ PASS | While primarily a TUI, the underlying `Activity` data structure, including `due_date_time`, is programmatically accessible. The displayed activity list provides a human-readable output, and the data itself can be consumed by other programmatic interfaces if needed, supporting the spirit of dual consumption where applicable.                                                                                                                                                                                                                                        |
| VI | Grounded Answers Only         | ✅ PASS | The system will only store, display, and sort by due dates and times that are directly provided by the user through explicit input. It will not generate or infer due dates/times using AI or other speculative methods, ensuring all information is grounded in user input. |

## Project Structure

### Documentation (this feature)

```
specs/
└── i-want-to-add-due-date-and-time-field-to-the-activities/
    ├── frame.md
    ├── plan.md
    ├── shaping.md
    └── spec.md
```

### Source Code Changes

```
src/
└── brain/
    ├── models/
    │   └── activity.py           # Modify: Add due_date_time field, update serialization/deserialization
    ├── data_manager.py           # Modify: Update save/load for activity with new field
    ├── ui/
    │   ├── components/           # New directory for reusable TUI components
    │   │   └── date_time_picker.py # New: TUI widget for intuitive date/time selection
    │   ├── activity_form.py      # Modify: Integrate date_time_picker into activity creation/edit form
    │   └── activity_list_view.py # Modify: Display due_date_time, add sorting logic and controls
    └── commands/
        └── activity_commands.py  # Modify: Update commands to pass/receive due_date_time from UI to data_manager
tests/
└── brain/
    ├── models/
    │   └── test_activity.py      # Modify/New: Add tests for due_date_time field behavior and serialization
    ├── data_manager.py           # Modify/New: Add tests for persistence of due_date_time
    └── ui/
        ├── components/
        │   └── test_date_time_picker.py # New: Add tests for the date/time picker component's functionality
        └── test_activity_form.py # Modify/New: Add tests for form interaction with due_date_time
```

**Structure Decision**: The proposed structure extends existing `models`, `data_manager`, `ui`, and `commands` modules, adding a new `ui/components` subdirectory specifically for the dedicated `date_time_picker` widget. This approach maintains the current logical separation of concerns, keeps related code together, and promotes the reusability of the new UI component, aligning directly with the "Direct Field Addition and UI Sorting" shape.

## Implementation Notes

*   **Date/Time Storage Format**: The `due_date_time` field in the `Activity` model will internally be represented as a Python `datetime` object. For persistent storage (e.g., in JSON files), it will be serialized to an ISO 8601 formatted string (e.g., `YYYY-MM-DDTHH:MM:SSZ` or with a timezone offset) to ensure consistent, unambiguous storage and retrieval across sessions. This will necessitate updates to the `Activity` model's serialization and deserialization methods and the `data_manager` functions.
*   **Handling `None` for Unscheduled Activities**: Activities without a due date will have their `due_date_time` attribute set to `None`.