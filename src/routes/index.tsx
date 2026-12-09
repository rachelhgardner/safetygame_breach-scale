import { createFileRoute } from "@tanstack/react-router";
import { BreachScaleGame } from "@/components/BreachScaleGame";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Breach Scale — How big is 8 million, really?" },
      {
        name: "description",
        content:
          "A whimsical higher-or-lower trivia game. Guess if the Carnival breach affected more or less people than pop-culture comparisons.",
      },
      { property: "og:title", content: "Breach Scale" },
      {
        property: "og:description",
        content: "Higher-or-lower trivia for data-breach numbers. Stack a streak.",
      },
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
