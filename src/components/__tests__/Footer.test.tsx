import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "../../test/mocks";
import Footer from "../Footer";

describe("Footer", () => {
  it("renders the logo", () => {
    render(<Footer />);
    expect(screen.getByAltText("M-Swastha")).toBeInTheDocument();
  });

  it("renders the brand description", () => {
    render(<Footer />);
    expect(
      screen.getByText(/M-SWASTH is a technology driven Digital HealthCare/)
    ).toBeInTheDocument();
  });

  it("renders social media links with correct aria labels", () => {
    render(<Footer />);
    expect(screen.getByLabelText("Instagram")).toBeInTheDocument();
    expect(screen.getByLabelText("Facebook")).toBeInTheDocument();
    expect(screen.getByLabelText("LinkedIn")).toBeInTheDocument();
    expect(screen.getByLabelText("X")).toBeInTheDocument();
  });

  it("renders quick links section with core links", () => {
    render(<Footer />);
    expect(screen.getByText("Quick Links")).toBeInTheDocument();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About Us")).toBeInTheDocument();
    expect(screen.getByText("Services")).toBeInTheDocument();
    expect(screen.getByText("Blog")).toBeInTheDocument();
    expect(screen.getByText("Privacy Policy")).toBeInTheDocument();
    expect(screen.getByText("Terms & Conditions")).toBeInTheDocument();
    expect(screen.getByText("Grievance Redressal Policy")).toBeInTheDocument();
  });

  it("does NOT render homepage-only links by default", () => {
    render(<Footer />);
    expect(screen.queryByText("Shipping Policy")).not.toBeInTheDocument();
    expect(screen.queryByText("Refund Policy")).not.toBeInTheDocument();
    expect(screen.queryByText("Return Policy")).not.toBeInTheDocument();
  });

  it("renders homepage-only links when showAllLinks is true", () => {
    render(<Footer showAllLinks />);
    expect(screen.getByText("Shipping Policy")).toBeInTheDocument();
    expect(screen.getByText("Refund Policy")).toBeInTheDocument();
    expect(screen.getByText("Return Policy")).toBeInTheDocument();
  });

  it("renders download app section with store badges", () => {
    render(<Footer />);
    expect(screen.getByText("Download App")).toBeInTheDocument();
    expect(screen.getByAltText("Download on the App Store")).toBeInTheDocument();
    expect(screen.getByAltText("Get it on Google Play")).toBeInTheDocument();
  });

  it("renders dynamic copyright year", () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument();
  });

  it("renders 'All Rights Reserved' (not 'All Right Reserved')", () => {
    render(<Footer />);
    expect(screen.getByText(/All Rights Reserved/)).toBeInTheDocument();
  });
});
