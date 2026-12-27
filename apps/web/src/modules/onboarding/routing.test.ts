import { describe, expect, it } from "vitest";

import {
  getProfileResumePath,
  shouldRedirectCompletedOnboarding,
} from "./routing";

describe("company onboarding routing", () => {
  it("resumes managers at their durable saved step", () => {
    expect(
      getProfileResumePath({
        completedAt: null,
        currentStep: 5,
        role: "OWNER",
      }),
    ).toBe("/onboarding/positioning-brand");
  });

  it("keeps refresh and login recovery on the step persisted by one submission", () => {
    expect(
      getProfileResumePath({
        completedAt: null,
        currentStep: 2,
        role: "OWNER",
      }),
    ).toBe("/onboarding/problem");
  });

  it("keeps non-managers out of the profile editor", () => {
    expect(
      getProfileResumePath({
        completedAt: null,
        currentStep: 4,
        role: "VIEWER",
      }),
    ).toBeNull();
  });

  it("does not reintroduce onboarding after completion", () => {
    expect(
      getProfileResumePath({
        completedAt: "2026-08-25T00:00:00Z",
        currentStep: 8,
        role: "OWNER",
      }),
    ).toBeNull();
    expect(
      shouldRedirectCompletedOnboarding({
        completedAt: "2026-08-25T00:00:00Z",
        editing: false,
      }),
    ).toBe(true);
    expect(
      shouldRedirectCompletedOnboarding({
        completedAt: "2026-08-25T00:00:00Z",
        editing: true,
      }),
    ).toBe(false);
  });
});
