import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "../../test/mocks";
import Blog from "../Blog";

describe("Blog", () => {
  it("renders the section heading", () => {
    render(<Blog />);
    expect(screen.getByText("Blog & Insights")).toBeInTheDocument();
    expect(screen.getByText("M-Swastha")).toBeInTheDocument();
  });

  it("renders only the first 3 blog posts on homepage", () => {
    render(<Blog />);
    const articles = screen.getAllByRole("article");
    expect(articles.length).toBe(3);
  });

  it("renders blog post titles from the shared data source", () => {
    render(<Blog />);
    expect(
      screen.getByText("Understanding Hypertension & Holistic Approach to Control")
    ).toBeInTheDocument();
  });

  it("renders 'Read Article' links with slug-based hrefs (not #)", () => {
    render(<Blog />);
    const readLinks = screen.getAllByText("Read Article");
    readLinks.forEach((link) => {
      const href = link.closest("a")?.getAttribute("href");
      expect(href).not.toBe("#");
      expect(href).toMatch(/^\/blog\//);
    });
  });

  it("renders 'View All Articles' link to /blog", () => {
    render(<Blog />);
    const viewAll = screen.getByText("View All Articles");
    expect(viewAll.closest("a")).toHaveAttribute("href", "/blog");
  });
});
