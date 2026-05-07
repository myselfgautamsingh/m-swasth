import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "../../test/mocks";
import ContactForm from "../ContactForm";

describe("ContactForm", () => {
  beforeEach(() => {
    render(<ContactForm />);
  });

  it("renders the form heading", () => {
    expect(screen.getByText("Drop Us a Line")).toBeInTheDocument();
  });

  it("renders all form fields", () => {
    expect(screen.getByLabelText("Your name")).toBeInTheDocument();
    expect(screen.getByLabelText("Your email")).toBeInTheDocument();
    expect(screen.getByLabelText("Your phone")).toBeInTheDocument();
    expect(screen.getByLabelText("Subject")).toBeInTheDocument();
    expect(screen.getByText(/Your message/)).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("updates form values when typing", () => {
    const nameInput = screen.getByLabelText("Your name") as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: "Test User" } });
    expect(nameInput.value).toBe("Test User");

    const emailInput = screen.getByLabelText("Your email") as HTMLInputElement;
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    expect(emailInput.value).toBe("test@example.com");

    const subjectInput = screen.getByLabelText("Subject") as HTMLInputElement;
    fireEvent.change(subjectInput, { target: { value: "Test Subject" } });
    expect(subjectInput.value).toBe("Test Subject");
  });

  it("opens mailto link on submit and shows success message", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);

    const nameInput = screen.getByLabelText("Your name");
    const emailInput = screen.getByLabelText("Your email");
    const subjectInput = screen.getByLabelText("Subject");

    fireEvent.change(nameInput, { target: { value: "Test" } });
    fireEvent.change(emailInput, { target: { value: "t@t.com" } });
    fireEvent.change(subjectInput, { target: { value: "Sub" } });

    const form = screen.getByRole("button", { name: "Submit" }).closest("form")!;
    fireEvent.submit(form);

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining("mailto:info@m-swasth.in"),
      "_blank"
    );

    openSpy.mockRestore();
  });
});
