"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  reveal("seam"),
  { part: "shell", duration: 280, frames: { fillOpacity: [0, 0.1] } },
];

export const ShieldIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M12 2.75 3.5 6q0 10 8.5 15.25Z" />}
    holdOnHover
  >
    <path
      data-part="shell"
      pathLength="1"
      fill="currentColor"
      fillOpacity="0"
      d="M12 2.75 3.5 6q0 10 8.5 15.25Q20.5 16 20.5 6Z"
    />

    <path data-part="seam" pathLength="1" opacity="0" d="M12 6.25v10.5" />
  </MotionIcon>
);
