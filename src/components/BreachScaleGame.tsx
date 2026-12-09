import { useEffect, useMemo, useState } from "react";
import {
  COMPARISONS,
  SEED,
  formatNumber,
  shuffled,
  type Comparison,
} from "@/lib/breach-data";

type Phase = "intro" | "playing" | "reveal" | "gameover";
type Guess = "anchor" | "comparison";


const TOTAL_ROUNDS = 5;
// Make the breach (6M) the bigger number more often — the whole point is "wow, 6M is a LOT".
const ROUNDS_WHERE_BREACH_IS_BIGGER = 4;

function buildDeck(): Comparison[] {
  const smaller = shuffled(COMPARISONS.filter((c) => c.value < SEED.value));
  const larger = shuffled(COMPARISONS.filter((c) => c.value >= SEED.value));
  const wantSmall = Math.min(ROUNDS_WHERE_BREACH_IS_BIGGER, smaller.length);
  const wantLarge = TOTAL_ROUNDS - wantSmall;
  return shuffled([...smaller.slice(0, wantSmall), ...larger.slice(0, wantLarge)]);
}

export function BreachScaleGame() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [deck, setDeck] = useState<Comparison[]>(() => buildDeck());
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lastGuess, setLastGuess] = useState<Guess | null>(null);
  const [wasCorrect, setWasCorrect] = useState<boolean | null>(null);

  const current = deck[index];
  const anchor = SEED.value;

  function start() {
    setDeck(buildDeck());

    setIndex(0);
    setScore(0);
    setLastGuess(null);
    setWasCorrect(null);
    setPhase("playing");
  }

  function guess(g: Guess) {
    if (!current || phase !== "playing") return;
    const truth: Guess = anchor > current.value ? "anchor" : "comparison";
    const correct = g === truth;
    setLastGuess(g);
    setWasCorrect(correct);
    setPhase("reveal");
    if (correct) setScore((s) => s + 1);

    setTimeout(() => {
      const next = index + 1;
      if (next >= TOTAL_ROUNDS) {
        setPhase("gameover");
      } else {
        setIndex(next);
        setLastGuess(null);
        setWasCorrect(null);
        setPhase("playing");
      }
    }, 1600);
  }

  const roundNumber = Math.min(index + 1, TOTAL_ROUNDS);

  return (
    <main className="min-h-screen w-full px-4 py-6 sm:py-10">
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        {phase !== "intro" && (
          <Header
            round={roundNumber}
            total={TOTAL_ROUNDS}
            score={score}
            showProgress={true}
          />
        )}
        {phase === "intro" && <Intro onStart={start} />}
        {(phase === "playing" || phase === "reveal") && current && (
          <Round
            anchor={anchor}
            comparison={current}
            phase={phase}
            lastGuess={lastGuess}
            wasCorrect={wasCorrect}
            onGuess={guess}
          />
        )}
        {phase === "gameover" && (
          <GameOver
            score={score}
            total={TOTAL_ROUNDS}
            onRestart={start}
          />
        )}
        {phase !== "intro" && <Footer />}
      </div>
    </main>
  );
}


function Header({
  round,
  total,
  score,
  showProgress,
}: {
  round: number;
  total: number;
  score: number;
  showProgress: boolean;
}) {
  return (
    <header className="flex items-center justify-between gap-3">
      <div className="flex items-baseline gap-2">
        <span className="text-2xl">🎪</span>
        <h1 className="font-display text-2xl tracking-tight sm:text-3xl">
          Breach Scale
        </h1>
      </div>
      {showProgress && (
        <div className="flex items-center gap-2">
          <Badge label="Round" value={`${round}/${total}`} tone="primary" />
          <Badge label="Score" value={score} tone="accent" />
        </div>
      )}
    </header>
  );
}


function Badge({
  label,
  value,
  tone,
}: {
  label: string;
  value: number | string;
  tone: "primary" | "accent";
}) {

  const cls =
    tone === "primary"
      ? "bg-primary text-primary-foreground"
      : "bg-accent text-accent-foreground";
  return (
    <div
      className={`flex items-center gap-2 rounded-full border-2 border-foreground px-3 py-1 font-mono text-sm shadow-pop-sm ${cls}`}
    >
      <span className="opacity-80">{label}</span>
      <span className="font-bold tabular-nums">{value}</span>
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center py-4">
      <div className="relative w-full max-w-2xl overflow-hidden border-[12px] border-primary bg-background shadow-[16px_16px_0_0_hsl(var(--secondary)),24px_24px_0_0_hsl(var(--primary))]">
        {/* Dotted marquee bulb frame */}
        <div className="pointer-events-none absolute inset-1 border-[6px] border-dotted border-secondary opacity-60" />
        {/* Corner brackets */}
        <div className="absolute left-4 top-4 h-10 w-10 border-l-4 border-t-4 border-primary" />
        <div className="absolute right-4 top-4 h-10 w-10 border-r-4 border-t-4 border-primary" />
        <div className="absolute bottom-4 left-4 h-10 w-10 border-b-4 border-l-4 border-primary" />
        <div className="absolute bottom-4 right-4 h-10 w-10 border-b-4 border-r-4 border-primary" />

        <div className="relative flex flex-col items-center px-6 py-12 text-center sm:px-12 sm:py-16">
          {/* Branding */}
          <div className="mb-8 flex items-center gap-3 animate-pop-in">
            <span className="text-3xl">🎪</span>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-primary sm:text-sm">
              Breach Scale
            </span>
          </div>

          {/* Top badge */}
          <div className="mb-6 inline-block bg-accent px-4 py-1 shadow-pop-sm">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-accent-foreground sm:text-xs">
              ⚠ One breach. Real people.
            </span>
          </div>

          {/* Hero number */}
          <h1
            className="font-display text-6xl italic leading-none text-primary sm:text-8xl animate-pop-in"
            style={{ textShadow: "4px 4px 0 hsl(var(--secondary))" }}
          >
            6,000,000
          </h1>

          {/* Body */}
          <p className="mt-8 max-w-md font-body text-base font-medium leading-relaxed text-accent sm:text-lg">
            Six million people had their data exposed in the Carnival Cruise
            Line breach.{" "}
            <em className="font-display not-italic font-bold text-primary">
              Cyber crime isn't abstract
            </em>{" "}
            — it hits a lot of humans.
          </p>

          {/* CTA */}
          <button
            onClick={onStart}
            className="group relative mt-10 inline-block"
          >
            <span className="absolute inset-0 translate-x-2 translate-y-2 bg-accent transition-transform group-hover:translate-x-1 group-hover:translate-y-1 group-active:translate-x-0 group-active:translate-y-0" />
            <span className="relative flex items-center gap-3 border-2 border-accent bg-hot px-8 py-4 font-display text-2xl italic text-hot-foreground transition-transform group-hover:-translate-y-0.5 group-active:translate-x-1 group-active:translate-y-1 sm:text-3xl">
              Step right up
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </button>

          {/* Divider + footer */}
          <div className="mt-14 w-full border-t border-secondary/40 pt-6">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-accent">
              5 rounds · numbers are a rough estimate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}



function Round({
  anchor,
  comparison,
  phase,
  lastGuess,
  wasCorrect,
  onGuess,
}: {
  anchor: number;
  comparison: Comparison;
  phase: Phase;
  lastGuess: Guess | null;
  wasCorrect: boolean | null;
  onGuess: (g: Guess) => void;
}) {
  const revealing = phase === "reveal";

  // Randomize which side the anchor sits on per round, stable per comparison.
  const anchorOnLeft = useMemo(
    () => comparison.label.length % 2 === 0,
    [comparison.label],
  );

  const anchorCard = (
    <ChoiceCard
      kind="anchor"
      title={SEED.title}
      emoji={SEED.emoji}
      value={anchor}
      revealValue={revealing}
      disabled={revealing}
      pressed={lastGuess === "anchor"}
      correct={lastGuess === "anchor" ? wasCorrect : null}
      onClick={() => onGuess("anchor")}
    />
  );

  const comparisonCard = (
    <ChoiceCard
      kind="comparison"
      title={comparison.label}
      emoji={comparison.emoji}
      value={comparison.value}
      revealValue={revealing}
      disabled={revealing}
      pressed={lastGuess === "comparison"}
      correct={lastGuess === "comparison" ? wasCorrect : null}
      onClick={() => onGuess("comparison")}
    />
  );

  return (
    <section className="flex flex-col gap-4">
      <div
        key={comparison.label + String(revealing)}
        className={`flex items-center gap-3 ${
          revealing && wasCorrect === false ? "animate-shake" : "animate-pop-in"
        }`}
      >
        <div className="h-[2px] flex-1 bg-foreground" />
        <span className="rounded-full border-2 border-foreground bg-secondary px-6 py-2 font-display text-2xl sm:px-8 sm:py-3 sm:text-4xl">
          which is bigger?
        </span>
        <div className="h-[2px] flex-1 bg-foreground" />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {anchorOnLeft ? anchorCard : comparisonCard}
        <div className="flex items-center justify-center sm:hidden">
          <span className="rounded-full border-2 border-foreground bg-card px-3 py-0.5 font-display text-sm">
            vs
          </span>
        </div>
        {anchorOnLeft ? comparisonCard : anchorCard}
      </div>

      <p className="text-center font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        Tap the card with the <strong className="text-foreground">bigger number</strong>.
      </p>
    </section>
  );
}

function ChoiceCard({
  kind,
  title,
  emoji,
  value,
  revealValue,
  disabled,
  pressed,
  correct,
  onClick,
}: {
  kind: "anchor" | "comparison";
  title: string;
  emoji: string;
  value: number;
  revealValue: boolean;
  disabled: boolean;
  pressed: boolean;
  correct: boolean | null;
  onClick: () => void;
}) {
  const base =
    kind === "anchor"
      ? "bg-secondary text-secondary-foreground"
      : "bg-card text-foreground";

  const ring =
    pressed && correct === true
      ? "ring-4 ring-success/70"
      : pressed && correct === false
      ? "ring-4 ring-destructive/70"
      : "";

  const celebrate = pressed && correct === true;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`group relative flex flex-col items-start gap-3 overflow-visible rounded-3xl border-2 border-foreground p-5 text-left shadow-pop transition-transform sm:p-6 ${base} ${ring} ${
        celebrate ? "animate-correct-bounce" : ""
      } ${
        disabled
          ? "cursor-not-allowed"
          : "hover:-translate-y-1 active:translate-x-1 active:translate-y-1 active:shadow-pop-sm"
      }`}
    >
      {celebrate && (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full border-2 border-foreground bg-success px-3 py-1 font-display text-sm text-success-foreground shadow-pop-sm animate-stamp"
          >
            ✓ nailed it
          </span>
          <span aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-visible">
            {CONFETTI.map((c, i) => (
              <span
                key={i}
                className="absolute left-1/2 top-1/3 animate-confetti text-xl"
                style={{
                  // @ts-expect-error -- CSS custom properties
                  "--cx": c.cx,
                  "--cy": c.cy,
                  "--cr": c.cr,
                  animationDelay: c.delay,
                }}
              >
                {c.emoji}
              </span>
            ))}
          </span>
        </>
      )}

      <div className="relative z-[1] flex w-full items-start justify-between gap-2">
        <span className="text-3xl">{emoji}</span>
        <span className="rounded-full border border-current/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest opacity-80">
          {kind === "anchor" ? "the breach" : "real-world"}
        </span>
      </div>
      <p className="relative z-[1] font-display text-2xl leading-tight sm:text-3xl">{title}</p>
      {revealValue && (
        <p
          className={`relative z-[1] mt-2 font-display text-4xl leading-none tabular-nums animate-pop-in sm:text-5xl ${
            correct === true
              ? "text-success"
              : correct === false
              ? "text-destructive"
              : ""
          }`}
        >
          {formatNumber(value)}
        </p>
      )}
    </button>
  );
}

const CONFETTI = [
  { emoji: "🎉", cx: "-90px", cy: "-110px", cr: "320deg", delay: "0ms" },
  { emoji: "✨", cx: "80px", cy: "-130px", cr: "-280deg", delay: "60ms" },
  { emoji: "🎊", cx: "-40px", cy: "-150px", cr: "200deg", delay: "120ms" },
  { emoji: "⭐", cx: "120px", cy: "-90px", cr: "-360deg", delay: "40ms" },
  { emoji: "🎈", cx: "-130px", cy: "-70px", cr: "180deg", delay: "180ms" },
  { emoji: "💥", cx: "30px", cy: "-160px", cr: "420deg", delay: "100ms" },
];




function GameOver({
  score,
  total,
  onRestart,
}: {
  score: number;
  total: number;
  onRestart: () => void;
}) {
  const verdict = useMemo(() => verdictFor(score, total), [score, total]);
  const [shared, setShared] = useState<"idle" | "copied" | "shared">("idle");

  async function handleShare() {
    const text = `🎪 I scored ${score}/${total} on Breach Scale — ${verdict.title}\n\n${formatNumber(SEED.value)} people had their data exposed in the Carnival Cruise Line breach. Which real-world numbers are bigger? Take the five-round challenge and beat my score.`;
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (typeof navigator !== "undefined" && "share" in navigator) {
        await navigator.share({ title: "Breach Scale", text, url });
        setShared("shared");
        return;
      }
    } catch {
      // user cancelled or share failed — fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setShared("copied");
      setTimeout(() => setShared("idle"), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <section className="rounded-3xl border-2 border-foreground bg-card p-7 shadow-pop-lg sm:p-10">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Final score
      </p>
      <p className="mt-2 font-display text-7xl leading-none tabular-nums sm:text-8xl">
        {score}
        <span className="text-muted-foreground">/{total}</span>
      </p>
      <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
        {verdict.title}
      </h2>
      <p className="mt-2 text-muted-foreground">{verdict.line}</p>

      <p className="mt-6 rounded-2xl border-2 border-foreground bg-muted p-4 text-sm">
        Remember:{" "}
        <strong className="text-foreground">6,000,000 people</strong> had their
        data exposed in the Carnival breach. That's the scale of one incident.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-3 rounded-full border-2 border-foreground bg-primary px-7 py-3 font-display text-2xl text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-pop-sm"
        >
          Play again <span aria-hidden>↻</span>
        </button>
        <button
          onClick={handleShare}
          className="inline-flex items-center gap-3 rounded-full border-2 border-foreground bg-accent px-7 py-3 font-display text-2xl text-accent-foreground shadow-pop transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-pop-sm"
        >
          {shared === "copied" ? "Copied!" : shared === "shared" ? "Shared!" : "Share score"}{" "}
          <span aria-hidden>{shared === "idle" ? "↗" : "✓"}</span>
        </button>
      </div>
    </section>
  );
}


function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "primary" | "accent";
}) {
  const cls =
    tone === "primary"
      ? "bg-primary text-primary-foreground"
      : "bg-accent text-accent-foreground";
  return (
    <div className={`rounded-2xl border-2 border-foreground p-4 shadow-pop-sm ${cls}`}>
      <p className="font-mono text-[11px] uppercase tracking-widest opacity-80">{label}</p>
      <p className="mt-1 font-display text-4xl tabular-nums">{value}</p>
    </div>
  );
}

function Footer() {
  return (
    <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
      Numbers are a rough estimate
    </p>
  );
}

function verdictFor(score: number, total: number) {
  if (score === 0) return { title: "Oof. Cold open.", line: "Scale is hard to feel. That's the whole point." };
  if (score <= Math.floor(total / 2)) return { title: "Getting warmer.", line: "Big numbers blur together — even when they're people." };
  if (score < total) return { title: "Sharp eye.", line: "You've got a real feel for scale." };
  return { title: "Perfect run 🎡", line: "Statistician of the boardwalk. Honestly suspicious." };
}

