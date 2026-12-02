import { describe, expect, it } from "vitest";
import { getTrialState, TRIAL_LENGTH_DAYS } from "./trial";

describe("7-day free trial", () => {
  it("lasts seven days", () => {
    expect(TRIAL_LENGTH_DAYS).toBe(7);
  });

  it("shows four full calendar days remaining on the fourth day", () => {
    const state = getTrialState("2026-01-08T00:00:00.000Z", new Date("2026-01-04T00:00:00.000Z"));
    expect(state.daysRemaining).toBe(4);
    expect(state.isExpired).toBe(false);
  });

  it("marks the trial expired at its end time", () => {
    const state = getTrialState("2026-01-08T00:00:00.000Z", new Date("2026-01-08T00:00:00.000Z"));
    expect(state.daysRemaining).toBe(0);
    expect(state.isExpired).toBe(true);
  });
});
