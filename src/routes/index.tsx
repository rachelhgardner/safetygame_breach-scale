import { createFileRoute } from "@tanstack/react-router";
import { BreachScaleGame } from "@/components/BreachScaleGame";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Breach Scale — How big is 6 million, really?" },
      {
        name: "description",
        content:
          "Six million people. One data breach. Play five rounds of Breach Scale and guess which real-world number is bigger.",
      },
      { property: "og:title", content: "Breach Scale — How big is 6 million, really?" },
      {
        property: "og:description",
        content: "Six million people. One data breach. Can you put that number in perspective? Play five rounds and share your score.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,500;1,9..144,700&family=Space+Grotesk:wght@400;500;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <BreachScaleGame />;
}
