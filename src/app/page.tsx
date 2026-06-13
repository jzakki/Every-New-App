"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type ColumnId = "now" | "next" | "feature";

type Activity = {
  id: string;
  description: string;
  column: ColumnId;
  createdAt: number;
};

type Column = {
  id: ColumnId;
  label: string;
  description: string;
  accent: string;
};

const STORAGE_KEY = "every-new-app.simple-to-do-list.activities";

const columns: Column[] = [
  {
    id: "now",
    label: "Now",
    description: "Activities that need your attention first.",
    accent: "#1f7a5c",
  },
  {
    id: "next",
    label: "Next",
    description: "Work queued for when the current focus clears.",
    accent: "#315f96",
  },
  {
    id: "feature",
    label: "Feature",
    description: "Ideas and activities to keep visible for later.",
    accent: "#b4532a",
  },
];

function createActivity(description: string, column: ColumnId): Activity {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    description,
    column,
    createdAt: Date.now(),
  };
}

function isColumnId(value: string): value is ColumnId {
  return columns.some((column) => column.id === value);
}

function readStoredActivities(): Activity[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored) as Partial<Activity>[];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter(
        (activity): activity is Activity =>
          typeof activity.id === "string" &&
          typeof activity.description === "string" &&
          typeof activity.createdAt === "number" &&
          typeof activity.column === "string" &&
          isColumnId(activity.column) &&
          activity.description.trim().length > 0,
      )
      .sort((a, b) => a.createdAt - b.createdAt);
  } catch {
    return [];
  }
}

export default function Home() {
  const [activities, setActivities] = useState<Activity[]>(() => readStoredActivities());
  const [description, setDescription] = useState("");
  const [selectedColumn, setSelectedColumn] = useState<ColumnId>("now");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingDescription, setEditingDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
  }, [activities]);

  const totalActivities = activities.length;

  const columnCounts = useMemo(
    () =>
      columns.reduce<Record<ColumnId, number>>(
        (counts, column) => ({
          ...counts,
          [column.id]: activities.filter((activity) => activity.column === column.id).length,
        }),
        { now: 0, next: 0, feature: 0 },
      ),
    [activities],
  );

  function handleCreateActivity(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedDescription = description.trim();

    if (!trimmedDescription) {
      setError("Enter an activity before adding it.");
      return;
    }

    setActivities((currentActivities) => [
      ...currentActivities,
      createActivity(trimmedDescription, selectedColumn),
    ]);
    setDescription("");
    setSelectedColumn("now");
    setError("");
  }

  function startEditing(activity: Activity) {
    setEditingId(activity.id);
    setEditingDescription(activity.description);
    setError("");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingDescription("");
    setError("");
  }

  function saveEdit(activityId: string) {
    const trimmedDescription = editingDescription.trim();

    if (!trimmedDescription) {
      setError("Activity descriptions cannot be blank.");
      return;
    }

    setActivities((currentActivities) =>
      currentActivities.map((activity) =>
        activity.id === activityId
          ? { ...activity, description: trimmedDescription }
          : activity,
      ),
    );
    cancelEditing();
  }

  function deleteActivity(activityId: string) {
    setActivities((currentActivities) =>
      currentActivities.filter((activity) => activity.id !== activityId),
    );
    if (editingId === activityId) {
      cancelEditing();
    }
  }

  function moveActivity(activityId: string, column: ColumnId) {
    setActivities((currentActivities) =>
      currentActivities.map((activity) =>
        activity.id === activityId ? { ...activity, column } : activity,
      ),
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#17211f]">
      <section className="border-b border-[#d8cebf] bg-[#fbf8f1]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10">
          <nav className="flex flex-wrap items-center justify-between gap-4" aria-label="Primary">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#766b5d]">
                Simple To-Do List
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-normal text-[#17211f] sm:text-5xl">
                Organize activities across Now, Next, and Feature.
              </h1>
            </div>
            <div className="rounded-full border border-[#d1c5b4] bg-white px-4 py-2 text-sm font-semibold text-[#39443f] shadow-sm">
              {totalActivities} {totalActivities === 1 ? "activity" : "activities"}
            </div>
          </nav>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <form
              onSubmit={handleCreateActivity}
              className="rounded-[8px] border border-[#cfc3b3] bg-white p-5 shadow-[0_20px_70px_rgba(46,39,29,0.08)] sm:p-7"
            >
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#b4532a]">
                  Add activity
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-normal text-[#17211f]">
                  Capture the next thing before it gets fuzzy.
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#5c6863]">
                  Add a plain-text activity, choose where it belongs, then move it as your priorities change.
                </p>
              </div>

              <label className="block text-sm font-semibold text-[#2d3834]" htmlFor="activity-description">
                Activity description
              </label>
              <textarea
                id="activity-description"
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  if (error) setError("");
                }}
                className="mt-2 min-h-28 w-full resize-y rounded-[8px] border border-[#cfc3b3] bg-[#fbf8f1] px-4 py-3 text-base leading-7 outline-none transition focus:border-[#1f7a5c] focus:ring-4 focus:ring-[#1f7a5c]/10"
                placeholder="Example: Buy groceries"
              />

              <fieldset className="mt-5">
                <legend className="text-sm font-semibold text-[#2d3834]">Column</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {columns.map((column) => (
                    <label
                      key={column.id}
                      className="flex cursor-pointer items-center gap-2 rounded-[8px] border border-[#d8cebf] bg-[#fbf8f1] px-3 py-3 text-sm font-medium text-[#39443f] transition has-[:checked]:border-[#17211f] has-[:checked]:bg-[#17211f] has-[:checked]:text-white"
                    >
                      <input
                        type="radio"
                        name="column"
                        value={column.id}
                        checked={selectedColumn === column.id}
                        onChange={() => setSelectedColumn(column.id)}
                        className="h-4 w-4 accent-[#1f7a5c]"
                      />
                      {column.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              {error ? (
                <p className="mt-4 rounded-[8px] border border-[#e3a389] bg-[#fff3ed] px-4 py-3 text-sm font-medium text-[#8d3518]">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-[8px] bg-[#17211f] px-5 text-sm font-semibold text-white transition hover:bg-[#2b3834] focus:outline-none focus:ring-4 focus:ring-[#1f7a5c]/20"
              >
                Add activity
              </button>
            </form>

            <aside className="rounded-[8px] border border-[#17211f] bg-[#17211f] p-5 text-[#fbf8f1] sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#b9c8c2]">Board status</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-normal">Three columns, one tidy activity flow.</h2>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {columns.map((column) => (
                  <div key={column.id} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                    <div
                      className="mb-4 h-1.5 rounded-full"
                      style={{ backgroundColor: column.accent }}
                      aria-hidden="true"
                    />
                    <p className="text-3xl font-semibold">{columnCounts[column.id]}</p>
                    <p className="mt-1 text-sm text-[#d7dfdb]">{column.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-6 text-[#c8d3ce]">
                Activities are saved in this browser, so your board remains available after refreshes and future visits on this device.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10" aria-labelledby="board-heading">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#b4532a]">Activity board</p>
            <h2 id="board-heading" className="mt-2 text-3xl font-semibold tracking-normal">
              Move work as your priorities change.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[#5c6863]">
            Edit activity text in place, delete completed or irrelevant items, and send each activity to another column with one click.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {columns.map((column) => {
            const columnActivities = activities.filter((activity) => activity.column === column.id);

            return (
              <section
                key={column.id}
                className="flex min-h-[420px] flex-col rounded-[8px] border border-[#d8cebf] bg-[#fbf8f1] p-4 shadow-[0_16px_45px_rgba(46,39,29,0.06)]"
                aria-labelledby={`${column.id}-heading`}
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#e5dccf] pb-4">
                  <div>
                    <div
                      className="mb-3 h-1.5 w-16 rounded-full"
                      style={{ backgroundColor: column.accent }}
                      aria-hidden="true"
                    />
                    <h3 id={`${column.id}-heading`} className="text-xl font-semibold">
                      {column.label}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#5c6863]">{column.description}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-[#39443f]">
                    {columnActivities.length}
                  </span>
                </div>

                <div className="mt-4 flex flex-1 flex-col gap-3">
                  {columnActivities.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center rounded-[8px] border border-dashed border-[#cfc3b3] bg-white/60 p-6 text-center text-sm leading-6 text-[#766b5d]">
                      No activities here yet.
                    </div>
                  ) : (
                    columnActivities.map((activity) => {
                      const otherColumns = columns.filter((candidate) => candidate.id !== activity.column);
                      const isEditing = editingId === activity.id;

                      return (
                        <article key={activity.id} className="rounded-[8px] border border-[#d8cebf] bg-white p-4">
                          {isEditing ? (
                            <div>
                              <label className="sr-only" htmlFor={`edit-${activity.id}`}>
                                Edit activity
                              </label>
                              <textarea
                                id={`edit-${activity.id}`}
                                value={editingDescription}
                                onChange={(event) => setEditingDescription(event.target.value)}
                                className="min-h-24 w-full resize-y rounded-[8px] border border-[#cfc3b3] bg-[#fbf8f1] px-3 py-2 text-sm leading-6 outline-none transition focus:border-[#1f7a5c] focus:ring-4 focus:ring-[#1f7a5c]/10"
                              />
                              <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => saveEdit(activity.id)}
                                  className="min-h-10 rounded-[8px] bg-[#17211f] px-4 text-sm font-semibold text-white transition hover:bg-[#2b3834] focus:outline-none focus:ring-4 focus:ring-[#1f7a5c]/20"
                                >
                                  Save
                                </button>
                                <button
                                  type="button"
                                  onClick={cancelEditing}
                                  className="min-h-10 rounded-[8px] border border-[#cfc3b3] px-4 text-sm font-semibold text-[#39443f] transition hover:bg-[#f1eadf] focus:outline-none focus:ring-4 focus:ring-[#1f7a5c]/10"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <p className="text-base font-semibold leading-7 text-[#17211f]">{activity.description}</p>
                              <div className="mt-4 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => startEditing(activity)}
                                  className="min-h-10 rounded-[8px] border border-[#cfc3b3] px-3 text-sm font-semibold text-[#39443f] transition hover:bg-[#f1eadf] focus:outline-none focus:ring-4 focus:ring-[#1f7a5c]/10"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteActivity(activity.id)}
                                  className="min-h-10 rounded-[8px] border border-[#e2b29c] px-3 text-sm font-semibold text-[#8d3518] transition hover:bg-[#fff3ed] focus:outline-none focus:ring-4 focus:ring-[#b4532a]/10"
                                >
                                  Delete
                                </button>
                              </div>
                              <div className="mt-3 flex flex-wrap gap-2 border-t border-[#eee6dc] pt-3">
                                {otherColumns.map((targetColumn) => (
                                  <button
                                    key={targetColumn.id}
                                    type="button"
                                    onClick={() => moveActivity(activity.id, targetColumn.id)}
                                    className="min-h-9 rounded-full bg-[#edf2ef] px-3 text-xs font-semibold text-[#2f4b43] transition hover:bg-[#dfe9e4] focus:outline-none focus:ring-4 focus:ring-[#1f7a5c]/10"
                                  >
                                    Move to {targetColumn.label}
                                  </button>
                                ))}
                              </div>
                            </>
                          )}
                        </article>
                      );
                    })
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
