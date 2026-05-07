import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "../../test/mocks";
import Testimonials from "../Testimonials";

describe("Testimonials", () => {
  it("renders the section heading", () => {
    render(<Testimonials />);
    expect(screen.getByText("Testimonials")).toBeInTheDocument();
    expect(screen.getByText("Customers")).toBeInTheDocument();
  });

  it("renders testimonial cards with names and roles", () => {
    render(<Testimonials />);
    // Each testimonial appears twice (doubled for scrolling), so use getAllByText
    const ananyaNames = screen.getAllByText("Ananya Reddy");
    expect(ananyaNames.length).toBeGreaterThanOrEqual(2);

    const rahulNames = screen.getAllByText("Rahul Menon");
    expect(rahulNames.length).toBeGreaterThanOrEqual(2);
  });

  it("renders testimonial comments", () => {
    render(<Testimonials />);
    const comments = screen.getAllByText(
      /M-Swastha made preventive healthcare so accessible/
    );
    expect(comments.length).toBeGreaterThanOrEqual(1);
  });

  it("renders initials for each testimonial card", () => {
    render(<Testimonials />);
    // "Ananya Reddy" → "AR"
    const initials = screen.getAllByText("AR");
    expect(initials.length).toBeGreaterThanOrEqual(2);
  });

  it("renders two scrolling rows", () => {
    const { container } = render(<Testimonials />);
    const scrollContainers = container.querySelectorAll(".animate-scroll-left, .animate-scroll-left-slow");
    expect(scrollContainers.length).toBe(2);
  });
});
