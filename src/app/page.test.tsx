import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the hero heading and primary CTAs", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /property moving, handled with care/i
    );
    expect(
      screen.getAllByRole("link", { name: /get an instant quote/i }).length
    ).toBeGreaterThan(0);
    expect(
      screen.getByRole("link", { name: /book a move/i })
    ).toBeInTheDocument();
  });

  it("lists the services", () => {
    render(<HomePage />);
    expect(screen.getByText("Residential Moving")).toBeInTheDocument();
    expect(screen.getByText("Commercial Moving")).toBeInTheDocument();
  });
});
