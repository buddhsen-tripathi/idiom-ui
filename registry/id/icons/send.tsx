"use client";

import { draw, MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  {
    part: "plane",
    frames: {
      transform: [
        "none",
        "translate(-1px,1px)",
        "translate(2px,-2px) scale(.4)",
        "translate(-2px,2px) scale(.4)",
        "none",
      ],
      opacity: [1, 1, 0, 0, 1],
      offset: [0, 0.15, 0.47, 0.48, 1],
    },
    duration: 790,
    delay: 0,
  },
  draw("trail", 105),
  draw("wake", 175),
];

export const SendIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path
        data-follow="plane"
        style={{ transformOrigin: "12px 12px" }}
        d="M20.9 3.2 10.6 13.35l2.6 6.9q.6 1.5 1.2 0Z"
      />
    }
  >
    <path
      data-part="plane"
      style={{ transformOrigin: "12px 12px" }}
      d="M20.9 3.2 3.7 9.6q-1.5.6 0 1.2l6.9 2.6 2.6 6.9q.6 1.5 1.2 0L20.9 3.2Zm-.6.6-9.7 9.6"
    />
    <path data-part="trail" pathLength="1" opacity="0" d="M3.5 19 8 14.5" />
    <path data-part="wake" pathLength="1" opacity="0" d="M6 21l3-3" />
  </MotionIcon>
);
