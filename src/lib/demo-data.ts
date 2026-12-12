/**
 * Demo scenario from the brief — the exact case used in the video
 * storyboard (docs/demo-script.md) and the verification run
 * (docs/verification.md).
 *
 * Original job: a 5-page website, 1 design revision included,
 * delivery 2026-12-20. The client then asks for: a text change on the
 * About page, 3 extra pages, a membership system, and a 4th redesign.
 */

import type { Project } from "@/types";

export const DEMO_PROJECT: Project = {
  id: "demo-5-page-website",
  name: "5-page website for Bright Bakery",
  clientName: "Bright Bakery",
  scopeText: [
    "5-page website: Home, About, Services, Portfolio, Contact",
    "1 design revision included",
    "Mobile-responsive layout",
    "Contact form on the Contact page",
    "Delivery: 2026-12-20",
  ].join("\n"),
  revisionsIncluded: 1,
  deliveryDate: "2026-12-20",
  hourlyRate: 35,
  createdAt: "2026-12-10",
};

export const DEMO_CLIENT_MESSAGE = [
  "Please change the text on the About page.",
  "Add 3 more pages: Blog, FAQ, and Testimonials.",
  "Add a membership system so customers can sign up and log in.",
  "This is the 4th time we are asking to redesign the homepage.",
].join("\n");
