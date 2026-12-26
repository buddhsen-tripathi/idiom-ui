"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const duration = 420;
// One line reaches the center, then the other three arms grow out of it.
const tracks: Track[] = [
  {
    part: "lead",
    duration,
    frames: {
      strokeDasharray: ["1 1", "1 1", "1 1"],
      strokeDashoffset: [1, 0, 0],
      offset: [0, 0.4, 1],
    },
  },
  {
    part: "arm",
    duration,
    frames: {
      strokeDasharray: ["1 1", "1 1", "1 1", "1 1"],
      strokeDashoffset: [1, 1, 1, 0],
      opacity: [0, 0, 1, 1],
      offset: [0, 0.4, 0.4, 1],
    },
  },
  { part: "fill", duration, frames: { opacity: [0, 0, 1], offset: [0, 0.4, 1] } },
];

export const CloseIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path
        data-part="fill"
        d="M5.5 5.5H9l3 3 3-3h3.5V9l-3 3 3 3v3.5H15l-3-3-3 3H5.5V15l3-3-3-3Z"
      />
    }
  >
    <path data-part="lead" pathLength="1" d="M5.5 5.5 12 12" />
    <path data-part="arm" pathLength="1" d="M12 12l6.5 6.5" />
    <path data-part="arm" pathLength="1" d="M12 12l6.5-6.5" />
    <path data-part="arm" pathLength="1" d="M12 12l-6.5 6.5" />
  </MotionIcon>
);
