import { describe, it, expect } from "vitest";
import { blogPosts } from "../blog-posts";

describe("blogPosts data", () => {
  it("exports an array of blog posts", () => {
    expect(Array.isArray(blogPosts)).toBe(true);
    expect(blogPosts.length).toBeGreaterThan(0);
  });

  it("each post has required fields", () => {
    blogPosts.forEach((post) => {
      expect(post.title).toBeTruthy();
      expect(post.excerpt).toBeTruthy();
      expect(post.date).toBeTruthy();
      expect(post.category).toBeTruthy();
      expect(post.slug).toBeTruthy();
    });
  });

  it("each post has a unique slug", () => {
    const slugs = blogPosts.map((p) => p.slug);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(slugs.length);
  });

  it("each post has a unique title", () => {
    const titles = blogPosts.map((p) => p.title);
    const uniqueTitles = new Set(titles);
    expect(uniqueTitles.size).toBe(titles.length);
  });

  it("slugs contain only URL-safe characters", () => {
    blogPosts.forEach((post) => {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
    });
  });

  it("no post has a dead # link as slug", () => {
    blogPosts.forEach((post) => {
      expect(post.slug).not.toBe("#");
      expect(post.slug).not.toBe("");
    });
  });
});
