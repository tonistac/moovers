"use client";

import { useActionState } from "react";
import { submitLead, type LeadFormState, type LeadType } from "@/app/actions/leads";
import { AvailabilityCalendar } from "@/components/AvailabilityCalendar";
import { propertySizes, timeSlots } from "@/lib/site-config";

const copy: Record<LeadType, { submitLabel: string; successMessage: string }> = {
  quote: {
    submitLabel: "Get My Instant Quote",
    successMessage: "Thanks! Your estimate request is in — we'll email you shortly.",
  },
  booking: {
    submitLabel: "Confirm Booking Request",
    successMessage: "Thanks! We'll call within the hour to confirm your booking.",
  },
  contact: {
    submitLabel: "Send Message",
    successMessage: "Thanks for reaching out! We'll get back to you soon.",
  },
};

const inputClasses =
  "w-full rounded-md border border-charcoal-100 px-4 py-3 text-base text-charcoal-900 placeholder:text-charcoal-500/60 focus:border-charcoal-500 focus:outline-none focus:ring-2 focus:ring-charcoal-500/30";
const labelClasses = "block text-sm font-medium text-charcoal-900 mb-1.5";

export function LeadForm({
  type,
  bookingCounts,
}: {
  type: LeadType;
  bookingCounts?: Record<string, number>;
}) {
  const action = submitLead.bind(null, type);
  const [state, formAction, pending] = useActionState<LeadFormState, FormData>(
    action,
    undefined
  );

  if (state?.success) {
    return (
      <div className="rounded-lg bg-charcoal-50 p-6 text-charcoal-900" role="status">
        {copy[type].successMessage}
      </div>
    );
  }

  const showMoveDetails = type === "quote" || type === "booking";
  const showSchedule = type === "booking";
  const showMessage = type === "contact";

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Full name
          </label>
          <input id="name" name="name" required className={inputClasses} placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClasses}
            placeholder="jane@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className={inputClasses}
          placeholder="(555) 019-2837"
        />
      </div>

      {showMoveDetails && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="origin_address" className={labelClasses}>
                Moving from
              </label>
              <input
                id="origin_address"
                name="origin_address"
                required
                className={inputClasses}
                placeholder="Current address"
              />
            </div>
            <div>
              <label htmlFor="destination_address" className={labelClasses}>
                Moving to
              </label>
              <input
                id="destination_address"
                name="destination_address"
                required
                className={inputClasses}
                placeholder="New address"
              />
            </div>
          </div>

          <div>
            <label htmlFor="property_size" className={labelClasses}>
              Property size
            </label>
            <select
              id="property_size"
              name="property_size"
              required
              className={inputClasses}
              defaultValue=""
            >
              <option value="" disabled>
                Select property size
              </option>
              {propertySizes.map((size) => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {showSchedule ? (
            <>
              <label className={labelClasses}>Move date</label>
              <AvailabilityCalendar
                name="preferred_date"
                counts={bookingCounts ?? {}}
              />
            </>
          ) : (
            <>
              <label htmlFor="preferred_date" className={labelClasses}>
                Estimated move date
              </label>
              <input
                id="preferred_date"
                name="preferred_date"
                type="date"
                className={inputClasses}
              />
            </>
          )}
        </div>

        {showSchedule && (
          <div>
            <label htmlFor="preferred_time_slot" className={labelClasses}>
              Time slot
            </label>
            <select
              id="preferred_time_slot"
              name="preferred_time_slot"
              required
              className={inputClasses}
              defaultValue=""
            >
              <option value="" disabled>
                Select a time slot
              </option>
              {timeSlots.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {showMessage && (
        <div>
          <label htmlFor="message" className={labelClasses}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className={inputClasses}
            placeholder="How can we help?"
          />
        </div>
      )}

      {!showMessage && (
        <div>
          <label htmlFor="message" className={labelClasses}>
            Anything else we should know? (optional)
          </label>
          <textarea id="message" name="message" rows={3} className={inputClasses} />
        </div>
      )}

      {state?.success === false && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-coral-500 px-6 py-3 font-semibold text-charcoal-900 hover:bg-coral-600 disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Submitting…" : copy[type].submitLabel}
      </button>
    </form>
  );
}
