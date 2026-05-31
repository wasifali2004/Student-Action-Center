// Verifies the urgency badge label and level-specific styling classes.
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import UrgencyBadge from "../components/UrgencyBadge";
import type { UrgencyLevel } from "../types";

const cases: Array<{ className: string; level: UrgencyLevel }> = [
  { level: "HIGH", className: "urgency-badge--high" },
  { level: "MEDIUM", className: "urgency-badge--medium" },
  { level: "LOW", className: "urgency-badge--low" },
];

afterEach(() => {
  cleanup();
});

describe("UrgencyBadge", () => {
  it.each(cases)("renders $level text", ({ level }) => {
    render(<UrgencyBadge level={level} />);

    expect(screen.getByText(level)).toBeInTheDocument();
  });

  it.each(cases)("applies the $className class", ({ className, level }) => {
    render(<UrgencyBadge level={level} />);

    expect(screen.getByText(level)).toHaveClass("urgency-badge", className);
  });
});
