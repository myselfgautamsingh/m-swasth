import React from "react";
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "../../test/mocks";
import Navbar from "../Navbar";

describe("Navbar", () => {
  beforeEach(() => {
    render(<Navbar />);
  });

  it("renders the logo with a link to home", () => {
    const logo = screen.getByAltText("M-Swastha");
    expect(logo).toBeInTheDocument();
    const logoLink = logo.closest("a");
    expect(logoLink).toHaveAttribute("href", "/");
  });

  it("renders all desktop nav links", () => {
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About Us")).toBeInTheDocument();
    expect(screen.getByText("Services")).toBeInTheDocument();
    expect(screen.getByText("Teams")).toBeInTheDocument();
    expect(screen.getByText("Blog")).toBeInTheDocument();
  });

  it("renders the Contact Us button", () => {
    const contactLinks = screen.getAllByText("Contact Us");
    expect(contactLinks.length).toBeGreaterThanOrEqual(1);
    const desktopContact = contactLinks[0];
    expect(desktopContact.closest("a")).toHaveAttribute("href", "/contact");
  });

  it("uses Link for page routes (/, /blog) and <a> for hash links", () => {
    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink).toHaveAttribute("href", "/");

    const blogLink = screen.getByText("Blog").closest("a");
    expect(blogLink).toHaveAttribute("href", "/blog");

    const aboutLink = screen.getByText("About Us").closest("a");
    expect(aboutLink).toHaveAttribute("href", "#about");

    const servicesLink = screen.getByText("Services").closest("a");
    expect(servicesLink).toHaveAttribute("href", "#services");
  });

  it("toggles mobile menu when hamburger is clicked", () => {
    const toggleButton = screen.getByLabelText("Toggle menu");
    expect(toggleButton).toBeInTheDocument();

    // Mobile menu should not be visible initially (links appear only in desktop)
    // After clicking, mobile links should appear (duplicated)
    fireEvent.click(toggleButton);

    // After toggle, we should see doubled nav items (desktop + mobile)
    const homeLinks = screen.getAllByText("Home");
    expect(homeLinks.length).toBe(2);
  });

  it("closes mobile menu when a mobile link is clicked", () => {
    const toggleButton = screen.getByLabelText("Toggle menu");
    fireEvent.click(toggleButton);

    const mobileHomeLinks = screen.getAllByText("Home");
    // Click the mobile one (second instance)
    fireEvent.click(mobileHomeLinks[1]);

    // After clicking, mobile menu should close — only desktop Home remains
    const homeLinks = screen.getAllByText("Home");
    expect(homeLinks.length).toBe(1);
  });
});
