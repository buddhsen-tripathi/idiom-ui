"use client";

import {
  draw,
  MotionIcon,
  type MotionIconProps,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "antenna", frames: { opacity: [1, 0, 0, 1] }, duration: 580, delay: 0 },
  transform("eyes", ["none", "scaleY(.01)", "none"], 85, 265),
  draw("signal", 90),
];

export const BotIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="4" y="7.5" width="16" height="12" rx="2.75" />}
  >
    <rect x="4" y="7.5" width="16" height="12" rx="2.75" />
    <path d="M12 7.5V4M2 12v3m20-3v3" />
    <circle data-part="antenna" fill="currentColor" stroke="none" cx="12" cy="3.5" r="1.5" />
    <path data-part="eyes" style={{ transformOrigin: "12px 13.5px" }} d="M9 12.5v2m6-2v2" />
    <path data-part="signal" pathLength="1" opacity="0" d="M8 4Q12 0 16 4" />
  </MotionIcon>
);
