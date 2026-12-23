"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("caret", ["none", "translate(-2px, 0px)"], 0, 300),
  reveal("pill"),
];

export const TagInputIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="5" y="8.5" width="8" height="7" rx="1" />}
    holdOnHover
  >
    <rect x="2.5" y="6" width="19" height="12" rx="1.75" />
    <path data-part="caret" d="M17 9v6" />
    <path data-part="remove" style={{ transformOrigin: "9px 12px" }} d="M7 10l4 4m0-4-4 4" />
    <path
      data-part="pill"
      pathLength="1"
      opacity="0"
      d="M6 8.5h6q1 0 1 1v5q0 1-1 1H6q-1 0-1-1v-5q0-1 1-1Z"
    />
  </MotionIcon>
);
