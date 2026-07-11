"use client";

import { useState } from "react";

export type AvailabilityCalendarProps = {
  name: string;
  counts: Record<string, number>;
};

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_LABELS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function toDateKey(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function isPastDay(year: number, month: number, day: number, today: Date): boolean {
  const cellTime = new Date(year, month, day).getTime();
  const todayTime = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  ).getTime();
  return cellTime < todayTime;
}

export function AvailabilityCalendar({ name, counts }: AvailabilityCalendarProps) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState("");

  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  function goToPrevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function goToNextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  return (
    <div>
      <input type="hidden" name={name} value={selected} />

      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={goToPrevMonth}
          aria-label="Previous month"
          className="rounded-md px-2 py-1 text-charcoal-700 hover:bg-charcoal-100"
        >
          ‹
        </button>
        <p className="font-semibold text-charcoal-900">
          {MONTH_LABELS[viewMonth]} {viewYear}
        </p>
        <button
          type="button"
          onClick={goToNextMonth}
          aria-label="Next month"
          className="rounded-md px-2 py-1 text-charcoal-700 hover:bg-charcoal-100"
        >
          ›
        </button>
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1 text-center text-xs font-medium text-charcoal-500">
        {WEEKDAY_LABELS.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} />;

          const weekday = new Date(viewYear, viewMonth, day).getDay();
          const isSunday = weekday === 0;
          const past = isPastDay(viewYear, viewMonth, day, today);
          const disabled = isSunday || past;
          const dateKey = toDateKey(viewYear, viewMonth, day);
          const count = counts[dateKey] ?? 0;
          const isSelected = selected === dateKey;

          return (
            <button
              key={dateKey}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              onClick={() => setSelected(dateKey)}
              className={[
                "relative rounded-md py-2 text-sm",
                disabled
                  ? "cursor-not-allowed text-charcoal-500/40"
                  : "text-charcoal-900 hover:bg-charcoal-100",
                isSelected ? "bg-coral-500 hover:bg-coral-500" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {day}
              {count > 0 && !disabled && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-charcoal-700 text-[10px] text-white">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <p className="mt-3 text-sm text-charcoal-700">
          Selected date: <strong className="text-charcoal-900">{selected}</strong>
        </p>
      )}
    </div>
  );
}
