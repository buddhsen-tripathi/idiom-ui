"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [reveal("underline", 0, 285)];

export const TooltipIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="4" width="18" height="12" rx="1.5" />}
    holdOnHover
  >
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M9 16l3 4 3-4" />
    <circle data-part="dot" fill="currentColor" stroke="none" cx="12" cy="7.75" r="1.05" />
    <path data-part="info" pathLength="1" d="M12 11v2" />
    <path data-part="underline" pathLength="1" opacity="0" d="M7.25 13.25h2.25" />
  </MotionIcon>
);
