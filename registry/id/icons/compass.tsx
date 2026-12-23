"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  {
    part: "needle",
    frames: {
      transform: [
        "rotate(0deg)",
        "rotate(-85deg)",
        "rotate(18deg)",
        "rotate(-6deg)",
        "rotate(0deg)",
      ],
    },
    duration: 1010,
  },
];

export const CompassIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path
        data-follow="needle"
        style={{ transformOrigin: "12px 12px" }}
        d="m16.6 7.4-2.7 6.5-3.8-3.8Z"
      />
    }
  >
    <circle cx="12" cy="12" r="9.5" />
    <g data-part="needle" style={{ transformOrigin: "12px 12px" }}>
      <path d="m16.6 7.4-2.7 6.5-6.5 2.7 2.7-6.5Z" />
      <path d="m10.1 10.1 3.8 3.8" />
    </g>
  </MotionIcon>
);
