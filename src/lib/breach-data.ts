// Comparisons for Breach Scale.
// Numbers chosen with rough real-world anchors; treated as trivia, not gospel.

export type Comparison = {
  label: string;
  emoji: string;
  value: number;
  hint?: string;
};

export const SEED = {
  title: "Carnival Cruise Line data breach",
  blurb: "people had their personal info exposed",
  value: 6_000_000,
  emoji: "🛳️",
};

// Order doesn't matter — we'll shuffle.
export const COMPARISONS: Comparison[] = [
  { label: "Population of Chicago", emoji: "🏙️", value: 2_660_000 },
  { label: "Taylor Swift's Instagram followers", emoji: "💅", value: 283_000_000 },
  { label: "Seats in Madison Square Garden", emoji: "🏟️", value: 20_789 },
  { label: "Spotify monthly listeners of Drake", emoji: "🎤", value: 78_000_000 },
  { label: "People who watched the Super Bowl 2024", emoji: "🏈", value: 123_000_000 },
  { label: "Population of Iceland", emoji: "🇮🇸", value: 376_000 },
  { label: "LEGO minifigures produced per year", emoji: "🧱", value: 800_000_000 },
  { label: "Active Wikipedia editors", emoji: "📚", value: 120_000 },
  { label: "Big Macs sold per day worldwide", emoji: "🍔", value: 6_500_000 },
  { label: "Tweets posted per day", emoji: "🐦", value: 500_000_000 },
  { label: "People named 'Kevin' in the US", emoji: "🧔", value: 1_200_000 },
  { label: "Stars visible to the naked eye", emoji: "✨", value: 9_000 },
  { label: "iPhones sold in 2023", emoji: "📱", value: 232_000_000 },
  { label: "Population of Tokyo metro area", emoji: "🗼", value: 37_400_000 },
  { label: "Netflix subscribers worldwide", emoji: "📺", value: 277_000_000 },
  { label: "Visitors to Disneyland Paris per year", emoji: "🏰", value: 9_900_000 },
  { label: "People at Burning Man", emoji: "🔥", value: 73_000 },
  { label: "Bees in an average hive", emoji: "🐝", value: 50_000 },
  { label: "Cars sold by Tesla in 2023", emoji: "🚗", value: 1_810_000 },
  { label: "Songs on Spotify", emoji: "🎵", value: 100_000_000 },
];

export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

export function shuffled<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
