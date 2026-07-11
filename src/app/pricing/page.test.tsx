import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import PricingPage from "@/app/pricing/page";

describe("PricingPage", () => {
  it("renders all six property size rows", () => {
    render(<PricingPage />);
    expect(screen.getByText("Studio")).toBeInTheDocument();
    expect(screen.getByText("1 Bedroom")).toBeInTheDocument();
    expect(screen.getByText("2 Bedroom")).toBeInTheDocument();
    expect(screen.getByText("3 Bedroom")).toBeInTheDocument();
    expect(screen.getByText("House (4+ Bedroom)")).toBeInTheDocument();
    expect(screen.getByText("Office / Commercial")).toBeInTheDocument();
  });

  it("links to the quote page", () => {
    render(<PricingPage />);
    expect(
      screen.getByRole("link", { name: /get an instant quote/i })
    ).toHaveAttribute("href", "/quote");
  });
});
