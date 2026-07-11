import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LeadForm } from "@/components/LeadForm";

vi.mock("@/app/actions/leads", () => ({
  submitLead: vi.fn(async () => ({ success: true as const })),
}));

import { submitLead } from "@/app/actions/leads";

describe("LeadForm", () => {
  beforeEach(() => {
    vi.mocked(submitLead).mockClear();
  });

  it("renders move details fields for a quote request", () => {
    render(<LeadForm type="quote" />);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/moving from/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/moving to/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/property size/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /get my instant quote/i })
    ).toBeInTheDocument();
  });

  it("omits move details and shows a message field for contact requests", () => {
    render(<LeadForm type="contact" />);
    expect(screen.queryByLabelText(/moving from/i)).not.toBeInTheDocument();
    expect(screen.getByLabelText(/^message$/i)).toBeInTheDocument();
  });

  it("submits the form and calls submitLead bound to the lead type", async () => {
    const user = userEvent.setup();
    render(<LeadForm type="quote" />);

    await user.type(screen.getByLabelText(/full name/i), "Jane Doe");
    await user.type(screen.getByLabelText(/^email$/i), "jane@example.com");
    await user.type(screen.getByLabelText(/moving from/i), "123 Main St");
    await user.type(screen.getByLabelText(/moving to/i), "456 Oak Ave");
    await user.selectOptions(screen.getByLabelText(/property size/i), "2br");

    await user.click(
      screen.getByRole("button", { name: /get my instant quote/i })
    );

    expect(await screen.findByRole("status")).toHaveTextContent(/thanks/i);
    expect(submitLead).toHaveBeenCalledWith(
      "quote",
      undefined,
      expect.any(FormData)
    );
  });

  it("renders the availability calendar (not a native date input) for booking requests", () => {
    const { container } = render(
      <LeadForm type="booking" bookingCounts={{}} />
    );
    expect(container.querySelector('input[type="date"]')).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /next month/i })
    ).toBeInTheDocument();
  });
});
