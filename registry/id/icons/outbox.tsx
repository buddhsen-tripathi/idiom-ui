"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  {
    part: "up",
    frames: {
      transform: ["none", "translateY(-8px)", "translateY(3px)", "none"],
      opacity: [1, 0, 0, 1],
      offset: [0, 0.47, 0.48, 1],
    },
    duration: 740,
    delay: 0,
  },
];

export const OutboxIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M5 9l2.5-5h9L19 9Z" />}>
    <path d="M3 9h18v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1ZM5 9l2.5-5h9L19 9" />
    <path data-part="up" d="M12 17v-5m-3 3 3-3 3 3" />
  </MotionIcon>
);
