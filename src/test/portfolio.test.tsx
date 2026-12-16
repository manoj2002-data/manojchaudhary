import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { cvContent } from "@/data/cv";
import { buildWhatsAppLink, content, navItems, siteConfig } from "@/data/portfolio";
import { routeTree } from "@/routeTree.gen";

describe("WhatsApp contact link", () => {
  it("keeps only digits from the phone number", () => {
    expect(buildWhatsAppLink("+977 980-000 0000")).toBe("https://wa.me/9779800000000");
  });

  it("Hire Me opens WhatsApp chat with +91 8956496988", () => {
    expect(buildWhatsAppLink(siteConfig.whatsappNumber)).toBe("https://wa.me/918956496988");
  });

  it("encodes the prefilled message", () => {
    expect(buildWhatsAppLink("977", "Hi Manoj!")).toBe("https://wa.me/977?text=Hi%20Manoj!");
  });
});

describe("Site pages", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it.each(["/cv", "/about", "/skills", "/projects", "/timeline", "/contact"])(
    "%s has its own page",
    (path) => {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    },
  );

  it("every menu item points to its own page", () => {
    expect(navItems.map((n) => n.to)).toEqual([
      "/about",
      "/skills",
      "/projects",
      "/timeline",
      "/contact",
    ]);
  });
});

describe("Language toggle content", () => {
  it("German and English have the same homepage sections", () => {
    expect(content.de.intro).toHaveLength(content.en.intro.length);
    expect(content.de.skills.items.map((s) => s.id)).toEqual(content.en.skills.items.map((s) => s.id));
    expect(content.de.projects.items.map((p) => p.id)).toEqual(
      content.en.projects.items.map((p) => p.id),
    );
  });

  it("shows the three requested homepage projects in order in both languages", () => {
    expect(content.en.projects.items.map((project) => project.title)).toEqual([
      "Nepal NOC Data Analysis",
      "Scholarship Tracker",
      "Debt Calculator",
    ]);
    expect(content.de.projects.items.map((project) => project.id)).toEqual(
      content.en.projects.items.map((project) => project.id),
    );
  });

  it("labels both project actions in English and German", () => {
    expect(content.en.projects.githubButton).toBe("View on GitHub");
    expect(content.en.projects.demoButton).toBe("Live Demo");
    expect(content.de.projects.githubButton).toBe("Auf GitHub ansehen");
    expect(content.de.projects.demoButton).toBe("Live-Demo");
  });
});

describe("Europass CV", () => {
  it("has the same sections in German and English", () => {
    expect(Object.keys(cvContent.de.sections)).toEqual(Object.keys(cvContent.en.sections));
    expect(cvContent.de.education).toHaveLength(cvContent.en.education.length);
    expect(cvContent.de.languages.items).toHaveLength(cvContent.en.languages.items.length);
  });

  it("lists Pune, India as the current address", () => {
    expect(cvContent.en.address).toBe("Pune, India");
    expect(cvContent.de.address).toBe("Pune, Indien");
  });
});
