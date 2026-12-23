"use client";

import { MotionIcon, type MotionIconProps, type Track, transform } from "../internal/motion-icon";

const tracks: Track[] = [
  transform(
    "mail",
    ["none", "translateY(5px) scaleX(.75)", "translateY(5px) scaleX(.75)", "none"],
    0,
    750,
  ),
  { part: "mail", frames: { opacity: [1, 1, 0, 0, 1] }, duration: 750, delay: 0 },
];

export const InboxIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 13h5q4 7 8 0h5v5.5q0 1.5-1.5 1.5h-15Q3 20 3 18.5Z" />}
  >
    <rect x="3" y="8.5" width="18" height="11.5" rx="1.5" />
    <path d="M3 13h5q4 7 8 0h5" />
    <path data-part="mail" style={{ transformOrigin: "12px 4.5px" }} d="M7 4.5h10" />
  </MotionIcon>
);
