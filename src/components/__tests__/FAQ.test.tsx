import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "../../test/mocks";
import FAQ from "../FAQ";

describe("FAQ", () => {
  it("renders all FAQ questions", () => {
    render(<FAQ />);
    expect(screen.getByText("What is M-Swasth E-Clinic?")).toBeInTheDocument();
    expect(screen.getByText("How many specialities does M-Swasth covers?")).toBeInTheDocument();
    expect(screen.getByText("What are the regulatory compliances for M-Swasth?")).toBeInTheDocument();
    expect(screen.getByText("Are the Doctors Empanelled?")).toBeInTheDocument();
    expect(screen.getByText("Is M-Swasth Doctor Consultation available in local vernacular?")).toBeInTheDocument();
  });

  it("shows answer when a question is clicked", () => {
    render(<FAQ />);
    const question = screen.getByText("What is M-Swasth E-Clinic?");
    fireEvent.click(question);

    expect(
      screen.getByText(/E-Clinics are healthcare kiosks/)
    ).toBeInTheDocument();
  });

  it("hides answer when clicked again (toggle)", () => {
    render(<FAQ />);
    const question = screen.getByText("What is M-Swasth E-Clinic?");

    fireEvent.click(question);
    expect(screen.getByText(/E-Clinics are healthcare kiosks/)).toBeInTheDocument();

    fireEvent.click(question);
    // Answer should be hidden (max-h-0 opacity-0), but it's still in the DOM
    // The component uses CSS to hide, so we check the parent container class
    const answerElement = screen.getByText(/E-Clinics are healthcare kiosks/);
    const container = answerElement.parentElement!;
    expect(container.className).toContain("max-h-0");
    expect(container.className).toContain("opacity-0");
  });

  it("only one answer is open at a time", () => {
    render(<FAQ />);

    fireEvent.click(screen.getByText("What is M-Swasth E-Clinic?"));
    const firstAnswer = screen.getByText(/E-Clinics are healthcare kiosks/).parentElement!;
    expect(firstAnswer.className).toContain("max-h-60");

    fireEvent.click(screen.getByText("How many specialities does M-Swasth covers?"));
    // First answer should now be closed
    expect(firstAnswer.className).toContain("max-h-0");
    // Second answer should be open
    const secondAnswer = screen.getByText(/M-Swasth covers 22\+ medical specialities/).parentElement!;
    expect(secondAnswer.className).toContain("max-h-60");
  });
});
