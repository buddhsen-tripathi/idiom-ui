"use client";

import { MotionIcon, type MotionIconProps, sweep, transform } from "../internal/motion-icon";

const tracks = [
  sweep("dial", 0, 745),
  transform("needle", ["none", "rotate(-46deg)", "rotate(65deg)", "none"], 0, 790),
];

export const GaugeIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M3 15a9 9 0 1 1 18 0H15a3 3 0 0 0-6 0Z" />}
  >
    <path data-part="dial" pathLength="1" d="M3 15a9 9 0 1 1 18 0" />
    <circle cx="12" cy="15" r="2.75" />
    <path data-part="needle" style={{ transformOrigin: "12px 15px" }} d="M12 12.25V8" />
  </MotionIcon>
);
