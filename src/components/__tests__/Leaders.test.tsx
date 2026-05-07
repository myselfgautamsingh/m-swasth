import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "../../test/mocks";
import Leaders from "../Leaders";

describe("Leaders", () => {
  it("renders the section heading", () => {
    render(<Leaders />);
    expect(screen.getByText("Our Leadership")).toBeInTheDocument();
    expect(screen.getByText("Leaders")).toBeInTheDocument();
  });

  it("renders all four leader names", () => {
    render(<Leaders />);
    // Each name appears twice: once in the flip card front, once in the back
    const neeraj = screen.getAllByText("Neeraj Maheshwari");
    expect(neeraj.length).toBe(2);

    const anurag = screen.getAllByText("Anurag Dod");
    expect(anurag.length).toBe(2);

    const prakash = screen.getAllByText("Prakash Ranjan");
    expect(prakash.length).toBe(2);

    const aswini = screen.getAllByText("Dr. Aswini Ashokan Naidu");
    expect(aswini.length).toBe(2);
  });

  it("renders leader roles", () => {
    render(<Leaders />);
    const ceoRoles = screen.getAllByText("CEO & Co-Founder");
    expect(ceoRoles.length).toBe(2);
  });

  it("uses correctly named image paths (not placeholder names)", () => {
    render(<Leaders />);
    const images = screen.getAllByRole("img");
    const leaderImages = images.filter(
      (img) => img.getAttribute("src")?.startsWith("/leaders/")
    );
    const srcs = leaderImages.map((img) => img.getAttribute("src"));
    expect(srcs).toContain("/leaders/neeraj.jpg");
    expect(srcs).toContain("/leaders/anurag.jpg");
    expect(srcs).toContain("/leaders/prakash.jpg");
    expect(srcs).toContain("/leaders/aswini.jpg");
    // Should NOT contain old placeholder names
    expect(srcs).not.toContain("/leaders/rajeev.jpg");
    expect(srcs).not.toContain("/leaders/priya.jpg");
    expect(srcs).not.toContain("/leaders/anita.jpg");
    expect(srcs).not.toContain("/leaders/vikram.jpg");
  });

  it("renders leader bios", () => {
    render(<Leaders />);
    expect(
      screen.getByText(/Co-Founder and CEO of M-Swasth/)
    ).toBeInTheDocument();
  });
});
