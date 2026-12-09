import { test } from "node:test";
import { strict as assert } from "node:assert";
import { COMPARISONS, SEED } from "./breach-data";

test("the game uses a six-million-person breach anchor", () => {
  assert.equal(SEED.value, 6_000_000);
});

test("the 2026 Super Bowl comparison uses reported US average viewership", () => {
  const comparison = COMPARISONS.find((item) => item.label === "US viewers of the Super Bowl 2026");
  assert.equal(comparison?.value, 124_900_000);
});

test("the 2025 iPhone comparison uses estimated shipments", () => {
  const comparison = COMPARISONS.find((item) => item.label === "iPhones shipped in 2025 (estimated)");
  assert.equal(comparison?.value, 251_700_000);
});

test("the 2025 Tesla comparison uses reported deliveries", () => {
  const comparison = COMPARISONS.find((item) => item.label === "Cars delivered by Tesla in 2025");
  assert.equal(comparison?.value, 1_636_129);
});