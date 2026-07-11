import { describe, expect, it, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AvailabilityCalendar } from "@/components/AvailabilityCalendar";

const SYSTEM_DATE = new Date(2026, 6, 15); // July 15, 2026

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(
    2,
    "0"
  )}`;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(SYSTEM_DATE);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("AvailabilityCalendar", () => {
  it("shows the current month and weekday headers", () => {
    render(<AvailabilityCalendar name="preferred_date" counts={{}} />);
    expect(screen.getByText("July 2026")).toBeInTheDocument();
    expect(screen.getByText("Sun")).toBeInTheDocument();
    expect(screen.getByText("Sat")).toBeInTheDocument();
  });

  it("disables a date before today", () => {
    render(<AvailabilityCalendar name="preferred_date" counts={{}} />);
    expect(screen.getByRole("button", { name: "1" })).toBeDisabled();
  });

  it("disables Sundays", () => {
    let day = 15;
    while (new Date(2026, 6, day).getDay() !== 0) day++;
    render(<AvailabilityCalendar name="preferred_date" counts={{}} />);
    expect(screen.getByRole("button", { name: String(day) })).toBeDisabled();
  });

  it("shows a booking count badge for a date with existing bookings", () => {
    let day = 15;
    while (new Date(2026, 6, day).getDay() === 0) day++;
    const key = dateKey(2026, 6, day);
    const { container } = render(
      <AvailabilityCalendar name="preferred_date" counts={{ [key]: 2 }} />
    );
    // Scoped to the badge element specifically — the day-of-month button
    // for day "2" also renders the text "2", so an unscoped getByText("2")
    // matches both and throws a multiple-elements error.
    const badge = container.querySelector(".bg-charcoal-700");
    expect(badge).toHaveTextContent("2");
  });

  it("selecting an enabled date sets the hidden input value", () => {
    let day = 20;
    while (new Date(2026, 6, day).getDay() === 0) day++;
    const { container } = render(
      <AvailabilityCalendar name="preferred_date" counts={{}} />
    );
    // fireEvent (synchronous) instead of userEvent — userEvent's internal
    // scheduling does not play well with vi.useFakeTimers() here and the
    // interaction hangs; fireEvent needs no such coordination for a plain click.
    fireEvent.click(screen.getByRole("button", { name: String(day) }));
    const hidden = container.querySelector(
      'input[type="hidden"]'
    ) as HTMLInputElement;
    expect(hidden.value).toBe(dateKey(2026, 6, day));
  });
});
