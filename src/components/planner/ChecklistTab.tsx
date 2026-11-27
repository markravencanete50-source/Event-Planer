"use client";
import { useState } from "react";
import type { EventPlan, Task } from "@/lib/types";
import { savePlan } from "@/lib/store";
import { fmtDate, uid } from "@/lib/format";
import { ProgressBar, btnPrimary, cardCls, inputCls, labelCls, todayIso } from "./ui";

function groupTasks(tasks: Task[], today: string) {
  const weekEnd = new Date(today + "T00:00:00");
  weekEnd.setDate(weekEnd.getDate() + 7);
  const weekIso = `${weekEnd.getFullYear()}-${String(weekEnd.getMonth() + 1).padStart(2, "0")}-${String(weekEnd.getDate()).padStart(2, "0")}`;
  const groups = new Map<string, { label: string; tasks: Task[] }>();
  const add = (key: string, label: string, t: Task) => {
    const g = groups.get(key) ?? { label, tasks: [] };
    g.tasks.push(t);
    groups.set(key, g);
  };
  const sorted = [...tasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  for (const t of sorted) {
    if (!t.done && t.dueDate < today) add("0-overdue", "Overdue", t);
    else if (t.dueDate <= weekIso) add("1-week", "This week", t);
    else {
      const d = new Date(t.dueDate + "T00:00:00");
      const label = d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
      add(`2-${t.dueDate.slice(0, 7)}`, label, t);
    }
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([key, g]) => ({ key, ...g }));
}

export function ChecklistTab({ plan }: { plan: EventPlan }) {
  const today = todayIso();
  const [title, setTitle] = useState("");
  const [due, setDue] = useState(today);
  const done = plan.tasks.filter((t) => t.done).length;
  const groups = groupTasks(plan.tasks, today);

  function toggle(id: string) {
    savePlan({ ...plan, tasks: plan.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) });
  }
  function remove(id: string) {
    savePlan({ ...plan, tasks: plan.tasks.filter((t) => t.id !== id) });
  }
  function add(e: React.FormEvent) {
    e.preventDefault();
    const name = title.trim();
    if (!name) return;
    const task: Task = { id: uid(), title: name, dueDate: due || today, done: false, category: "general" };
    savePlan({ ...plan, tasks: [...plan.tasks, task] });
    setTitle("");
  }

  return (
    <div className="space-y-5">
      <section className={cardCls}>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-ink">Your checklist</h2>
          <span className="text-sm font-medium text-muted">
            {done} of {plan.tasks.length} done
          </span>
        </div>
        <div className="mt-3">
          <ProgressBar value={done} max={plan.tasks.length} label="Checklist progress" />
        </div>
      </section>

      <form onSubmit={add} className={cardCls} aria-label="Add a task">
        <h3 className="text-base font-semibold text-ink">Add your own task</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_11rem]">
          <div>
            <label htmlFor="task-title" className={labelCls}>Task</label>
            <input id="task-title" className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Book the lechon" autoComplete="off" />
          </div>
          <div>
            <label htmlFor="task-due" className={labelCls}>Due date</label>
            <input id="task-due" type="date" className={inputCls} value={due} onChange={(e) => setDue(e.target.value)} />
          </div>
        </div>
        <button type="submit" disabled={!title.trim()} className={`${btnPrimary} mt-3 w-full !min-h-11 text-sm sm:w-auto`}>
          Add task
        </button>
      </form>

      {groups.length === 0 && <p className="rounded-2xl bg-blush/40 p-5 text-center text-muted">No tasks yet. Add your first one above.</p>}

      {groups.map((g) => (
        <section key={g.key} aria-labelledby={`g-${g.key}`}>
          <h3
            id={`g-${g.key}`}
            className={`mb-2 px-1 text-sm font-semibold uppercase tracking-[0.12em] ${g.label === "Overdue" ? "text-danger" : "text-rose"}`}
          >
            {g.label}
          </h3>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
            {g.tasks.map((t) => (
              <li key={t.id} className="flex items-center">
                <label className="flex min-h-14 flex-1 cursor-pointer items-center gap-3 py-2 pl-4 pr-2">
                  <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} className="size-6 shrink-0 accent-rose" />
                  <span className="min-w-0">
                    <span className={`block text-base ${t.done ? "text-muted line-through" : "text-ink"}`}>{t.title}</span>
                    <span className={`block text-xs ${!t.done && t.dueDate < today ? "font-semibold text-danger" : "text-muted"}`}>
                      Due {fmtDate(t.dueDate, plan.country)}
                    </span>
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => remove(t.id)}
                  aria-label={`Delete task: ${t.title}`}
                  className="flex size-12 shrink-0 items-center justify-center text-muted transition hover:text-danger"
                >
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

