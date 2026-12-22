import { createFileRoute } from "@tanstack/react-router";

import { ContactPanel } from "@/components/sections/ContactPanel";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Manoj Chaudhary, Data Analyst" },
      {
        name: "description",
        content:
          "Contact Manoj Chaudhary, Data Analyst, by email, WhatsApp or GitHub for Data Science & Analytics Master's and global data opportunities.",
      },
      { property: "og:title", content: "Contact — Manoj Chaudhary" },
      {
        property: "og:description",
        content:
          "Contact Manoj Chaudhary, Data Analyst, by email, WhatsApp or GitHub for Data Science & Analytics Master's and global data opportunities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPanel,
});
