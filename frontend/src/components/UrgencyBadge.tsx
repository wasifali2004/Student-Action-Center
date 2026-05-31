// Renders a compact urgency label with priority color treatment.
import type { UrgencyLevel } from "../types";

interface UrgencyBadgeProps {
  level: UrgencyLevel;
}

function UrgencyBadge({ level }: UrgencyBadgeProps) {
  return <span className={`urgency-badge urgency-badge--${level.toLowerCase()}`}>{level}</span>;
}

export default UrgencyBadge;
