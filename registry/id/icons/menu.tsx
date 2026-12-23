"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

// Cut a gap in each continuous stroke to reveal a bullet and its label.
function row(part: string, length: number, delay: number): Track {
  return {
    part,
    delay,
    duration: 310,
    frames: {
      strokeDasharray: ["3 0 14 17", "1.5 3 12.5 17", `0.4 4.6 ${length} 17`],
      offset: [0, 0.45, 1],
    },
  };
}

const tracks = [row("top", 10, 0), row("middle", 12, 45), row("bottom", 7, 90)];

export const MenuIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <path data-part="top" stroke="currentColor" strokeWidth="3" d="M3.5 7h17" />
        <path data-part="middle" stroke="currentColor" strokeWidth="3" d="M3.5 13h17" />
        <path data-part="bottom" stroke="currentColor" strokeWidth="3" d="M3.5 19h17" />
      </>
    }
    holdOnHover
  >
    <path data-part="top" d="M3.5 6h17" />
    <path data-part="middle" d="M3.5 12h17" />
    <path data-part="bottom" d="M3.5 18h17" />
  </MotionIcon>
);
