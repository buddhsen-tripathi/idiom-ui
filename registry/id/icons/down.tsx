"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const caret = "M5.5 9h13L12 16Z";

const tracks: Track[] = [
  transform("caret", ["none", "translate(0px, 1.5px)"], 0, 300),
  { part: "caret", duration: 280, frames: { fillOpacity: [0, 0.21] } },
  reveal("rule", 40),
];

export const DownIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d={caret} data-follow="caret" />}
    holdOnHover
  >
    <path
      data-part="caret"
      style={{ transformOrigin: "12px 12.5px" }}
      fill="currentColor"
      fillOpacity="0"
      d={caret}
    />
    <path data-part="rule" pathLength="1" opacity="0" d="M7 6.5h10" />
  </MotionIcon>
);
